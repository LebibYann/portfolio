// Serves dist/ compressed, as Cloudflare would, for the Lighthouse check in CI.
// Usage: node scripts/serve-dist.mjs [port]   (default 4322)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { extname, join, normalize } from 'node:path';

const root = join(import.meta.dirname, '..', 'dist');
const port = Number(process.argv[2] ?? 4322);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
};
// Already compressed formats are sent as they are.
const compressible = new Set(['.html', '.js', '.css', '.txt', '.md', '.xml', '.svg']);

async function resolve(path) {
  const file = join(root, path);
  try {
    if ((await stat(file)).isDirectory()) return join(file, 'index.html');
    return file;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const file = await resolve(path);
  const body = file ? await readFile(file).catch(() => null) : null;
  const status = body ? 200 : 404;
  const content = body ?? (await readFile(join(root, '404.html')));
  const ext = body ? extname(file) : '.html';
  const headers = { 'content-type': types[ext] ?? 'application/octet-stream' };
  let out = content;
  if (compressible.has(ext) && /gzip/.test(req.headers['accept-encoding'] ?? '')) {
    out = gzipSync(content, { level: 9 });
    headers['content-encoding'] = 'gzip';
  }
  res.writeHead(status, headers).end(out);
}).listen(port, '127.0.0.1', () => console.log(`dist/ on http://127.0.0.1:${port}`));
