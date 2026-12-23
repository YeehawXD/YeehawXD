// Gemmer de 5 menuskærme i skaerme/ som billeder (png) og som video med levende flammer (mp4, kræver ffmpeg).
// Kør `npm run build && npm run preview`, og så i et andet vindue: npm run skaerme
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
const base = process.argv[2] ?? 'http://localhost:4321/';
const out = process.argv[3] ?? 'skaerme';
const video = process.argv[4] !== 'kun-billeder';
const SEK = 8, FPS = 25;
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const optag = async (n) => {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(new URL(`/skaerm/${n}/`, base).href, { waitUntil: 'load' });
  await page.waitForSelector('html[data-klar]');
  // Alle bevægelser får en længde, der går op i videoen, så den kan køre i ring uden hop.
  await page.evaluate((sek) => {
    window.anim = document.getAnimations();
    anim.forEach((a, i) => {
      a.pause();
      const flamme = a.effect.target.tagName === 'svg';
      a.effect.updateTiming({ delay: 0, duration: (sek * 1000) / (flamme ? 2 * (2 + (i % 3)) : 2 + (i % 2)) });
      a.fase = (i * 0.37 % 1) * sek * 1000;
    });
    window.til = (t) => anim.forEach((a) => { a.currentTime = a.fase + t; });
    til(0);
  }, SEK);
  await page.screenshot({ path: `${out}/skaerm-${n}.png` });
  console.log(`skaerm-${n}`, await page.evaluate(() => {
    const box = document.querySelector('.cols').clientHeight;
    const min = (q) => Math.min(...[...document.querySelectorAll(q)].map((e) => parseFloat(getComputedStyle(e).fontSize)));
    return JSON.stringify({ ret: min('tbody b'), note: min('tbody span'), forHoej: [...document.querySelectorAll('.col')].some((c) => c.scrollHeight > box) });
  }));
  if (video) {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-threads', '1', '-preset', 'fast', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${out}/skaerm-${n}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = 0; f < SEK * FPS; f++) {
      await page.evaluate((t) => til(t), (f / FPS) * 1000);
      ff.stdin.write(await page.screenshot({ type: 'jpeg', quality: 93 }));
    }
    ff.stdin.end();
    await new Promise((ok, fejl) => ff.on('close', (c) => (c ? fejl(new Error(`ffmpeg ${c}`)) : ok())));
  }
  await page.close();
};
const koe = (process.argv[5] ?? '1,2,3,4,5').split(',');
await Promise.all([0, 1, 2].map(async () => { while (koe.length) await optag(koe.shift()); }));
await browser.close();
