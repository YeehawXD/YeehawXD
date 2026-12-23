import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` styrer canonical, OG og sitemap. Ret den, hvis domænet bliver et andet (også i src/data/site.ts og public/robots.txt).
export default defineConfig({
  site: 'https://grilleniotterup.dk',
  integrations: [sitemap({ filter: (url) => !url.includes('/skaerm/') })],
  // Adresserne fra den gamle hjemmeside, så gamle links stadig virker.
  redirects: { '/menu-1': '/#menukort', '/kontakt': '/#find-os' },
});
