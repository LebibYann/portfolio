// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

// Public address of the site: set SITE_URL in the Cloudflare build variables (Worker > Settings > Build).
// On Cloudflare (Pages sets CF_PAGES, Workers Builds sets WORKERS_CI), refuse to build without it: canonical URLs, the sitemap and
// /profile.md would otherwise point to localhost.
if ((process.env.CF_PAGES || process.env.WORKERS_CI) && !process.env.SITE_URL) {
  throw new Error('SITE_URL is not set: add it to the Cloudflare build environment variables (for example https://portfolio-yann-lebib.lebib-yann.workers.dev).');
}
const site = process.env.SITE_URL ?? 'http://localhost:4321';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    preact(),
    sitemap({ i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-US' } } }),
  ],
  build: {
    // The page CSS is small: inlining it saves a request on every page.
    inlineStylesheets: 'always',
  },
});
