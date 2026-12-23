// Laver delingsbilledet (public/og.png) ud fra forsiden. Kør `npm run build && npm run preview`, og så
//   node scripts/og.mjs http://localhost:4321/
import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto(process.argv[2] ?? 'http://localhost:4321/', { waitUntil: 'load' });
await page.addStyleTag({ content: '.head, .hero__cta { display: none !important } .hero { min-height: 630px !important; grid-template-rows: auto auto 1fr !important } .hero h1 { grid-column: 1 / 11 !important; font-size: 44px !important } .hero__spid { margin-top: 44px !important }' });
await page.waitForTimeout(300);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
