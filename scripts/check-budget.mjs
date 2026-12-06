// Static part of the performance budget, read from the build (Lighthouse CI checks the rest:
// transferred weight, requests, LCP, CLS and scores). Fails when a page goes over.
// Usage: npm run build && node scripts/check-budget.mjs
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = join(import.meta.dirname, '..', 'dist');
const KB = 1024;
const BUDGET = { html: 60 * KB, initialJs: 5 * KB };
const gz = (text) => gzipSync(Buffer.from(text), { level: 9 }).length;

let failed = false;
for (const page of ['index.html', 'en/index.html']) {
  const html = await readFile(join(dist, page), 'utf8');
  // Inline scripts run on load. Island code (component-url) only loads when a demo is opened.
  const inline = [...html.matchAll(/<script(?![^>]*type="application\/(?:ld\+)?json")[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
  const external = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
  const results = [
    ['HTML, compressed', gz(html), BUDGET.html],
    ['Initial JavaScript, compressed', gz(inline), BUDGET.initialJs],
  ];
  console.log(page);
  for (const [label, value, limit] of results) {
    const ok = value <= limit;
    failed ||= !ok;
    console.log(`  ${ok ? 'ok  ' : 'OVER'} ${label}: ${(value / KB).toFixed(1)} KB (budget ${limit / KB} KB)`);
  }
  if (external.length) {
    failed = true;
    console.log(`  OVER scripts loaded up front: ${external.join(', ')} (budget: none)`);
  }
}
if (failed) {
  console.error('\nPerformance budget exceeded.');
  process.exit(1);
}
