// Turns the Lighthouse CI run on the live site into src/data/measured.json, which the
// "Measures and eco-design" page displays. Run by .github/workflows/measure-live.yml.
// Usage: node scripts/write-measures.mjs <live home URL>
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const url = process.argv[2];
if (!url) throw new Error('Usage: node scripts/write-measures.mjs <live home URL>');
const root = join(import.meta.dirname, '..');
const manifest = JSON.parse(await readFile(join(root, '.lighthouseci', 'manifest.json'), 'utf8'));
const run = manifest.find((r) => r.isRepresentativeRun && new URL(r.url).pathname === new URL(url).pathname);
if (!run) throw new Error(`No Lighthouse run for ${url}`);
const report = JSON.parse(await readFile(run.jsonPath, 'utf8'));
const audits = report.audits;
const total = audits['resource-summary'].details.items.find((item) => item.resourceType === 'total');

// Inline scripts are part of the HTML: measure them on the page as served.
const html = await (await fetch(url)).text();
const inline = [...html.matchAll(/<script(?![^>]*type="application\/(?:ld\+)?json")[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
const external = report.audits['resource-summary'].details.items.find((item) => item.resourceType === 'script');

const round = (value, digits) => Number(value.toFixed(digits));
const score = (id) => Math.round(report.categories[id].score * 100);
const measured = {
  date: new Date(report.fetchTime).toISOString().slice(0, 10),
  url,
  weightKB: round(total.transferSize / 1024, 0),
  requests: total.requestCount,
  jsKB: round((gzipSync(Buffer.from(inline), { level: 9 }).length + (external?.transferSize ?? 0)) / 1024, 1),
  lcpSeconds: round(audits['largest-contentful-paint'].numericValue / 1000, 2),
  cls: round(audits['cumulative-layout-shift'].numericValue, 2),
  lighthouse: {
    performance: score('performance'),
    accessibility: score('accessibility'),
    bestPractices: score('best-practices'),
    seo: score('seo'),
  },
};
await writeFile(join(root, 'src', 'data', 'measured.json'), `${JSON.stringify(measured, null, 2)}\n`);
console.log(measured);
