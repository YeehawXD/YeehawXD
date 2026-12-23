// Samler den byggede hjemmeside i én fil, enkelt/index.html. Kør `npm run build` først.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const mime = { woff2: 'font/woff2', svg: 'image/svg+xml', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const inde = async (url) => `data:${mime[url.split('.').pop()]};base64,${(await readFile(`dist${url}`)).toString('base64')}`;
const byt = async (t, re, f) => { let ud = '', i = 0; for (const m of t.matchAll(re)) { ud += t.slice(i, m.index) + await f(m); i = m.index + m[0].length; } return ud + t.slice(i); };

let html = await readFile('dist/index.html', 'utf8');
html = await byt(html, /<link rel="stylesheet" href="([^"]+)"[^>]*>/g, async (m) =>
  `<style>${await byt(await readFile(`dist${m[1]}`, 'utf8'), /url\((\/_astro\/[^)]+)\)/g, async (u) => `url(${await inde(u[1])})`)}</style>`);
html = await byt(html, /<script type="module" src="([^"]+)"><\/script>/g, async (m) => `<script type="module">${await readFile(`dist${m[1]}`, 'utf8')}</script>`);
html = html.replace(/<link rel="(preload|sitemap|apple-touch-icon)"[^>]*>/g, '').replace(/<source [^>]*>/g, '').replace(/ srcset="[^"]*"/g, '');
html = await byt(html, /(href|src)="(\/[^"#]+\.(?:svg|jpe?g|png|webp))"/g, async (m) => `${m[1]}="${await inde(m[2])}"`);
html = html.replaceAll('href="/#', 'href="#');
html = html.replace('</title>', '</title><meta name="claude:search" content="Hjemmeside for Grillen i Otterup, en grillbar på Plantagevej 6. Viser menukort med priser i kategorier, åbningstider, adresse, rute og telefonnummer. Mørkegrå forside med store hvide bogstaver.">');
const rest = [...html.matchAll(/(?:href|src)="\/[^"]*"/g)].map((m) => m[0]);
if (rest.length) throw new Error(`Peger stadig på andre filer: ${rest.join(' ')}`);
await mkdir('enkelt', { recursive: true });
await writeFile('enkelt/index.html', html);
console.log(`enkelt/index.html, ${Math.round(html.length / 1024)} KB`);
