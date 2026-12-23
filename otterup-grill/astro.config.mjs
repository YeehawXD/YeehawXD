import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` styrer canonical, OG og sitemap. Ret den, hvis domænet bliver et andet (også i src/data/site.ts og public/robots.txt).
export default defineConfig({
  site: 'https://grilleniotterup.dk',
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
