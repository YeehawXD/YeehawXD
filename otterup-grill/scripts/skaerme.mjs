// Gemmer de 5 menuskærme som billeder i skaerme/ (1920 x 1080).
// Kør `npm run build && npm run preview`, og så i et andet vindue: npm run skaerme
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
const base = process.argv[2] ?? 'http://localhost:4321/';
const out = process.argv[3] ?? 'skaerme';
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
await Promise.all([1, 2, 3, 4, 5].map(async (n) => {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(new URL(`/skaerm/${n}/`, base).href, { waitUntil: 'load' });
  await page.waitForSelector('html[data-klar]');
  await page.screenshot({ path: `${out}/skaerm-${n}.png` });
  console.log(`skaerm-${n}`, await page.evaluate(() => {
    const box = document.querySelector('.cols').clientHeight;
    const min = (q) => Math.min(...[...document.querySelectorAll(q)].map((e) => parseFloat(getComputedStyle(e).fontSize)));
    const felt = document.querySelector('.felt');
    return JSON.stringify({ ret: min('tbody b'), note: min('tbody span'), forHoej: felt.scrollHeight > felt.clientHeight || [...document.querySelectorAll('.col')].some((c) => c.scrollHeight > box) });
  }));
}));
await browser.close();
