// Laver delingsbilledet (public/og.png) og telefonikonet. Kør `npm run build && npm run preview`, og så
//   node scripts/og.mjs http://localhost:4321/
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto(process.argv[2] ?? 'http://localhost:4321/', { waitUntil: 'load' });
await page.addStyleTag({ content: '.head, .hero__cta, .hero .status { display: none !important } .hero { min-height: 630px !important; align-content: center }' });
await page.waitForTimeout(300);
await page.screenshot({ path: 'public/og.png' });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<style>body{margin:0;background:#1F2937}svg{display:block;width:180px}</style>${await readFile('public/favicon.svg', 'utf8')}`);
await page.screenshot({ path: 'public/apple-touch-icon.png' });
await browser.close();
