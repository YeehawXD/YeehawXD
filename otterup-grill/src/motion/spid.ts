// Driveren: ét tal, `turn` (kvarte omgange), drejer alt på siden, der sidder på et spyd.
// Det løber stille af sig selv, scroll drejer det hurtigere, og markøren kan skubbe til bogstaverne.
import { gsap } from 'gsap';
import { isTouch, onPage, prefersReducedMotion, scrollState } from '../engine';

const SECONDS_PER_TURN = 3.6;
const LAG = 0.055; // forskydning fra bogstav til bogstav
let idle = 0;
let stopped = false;

const smooth = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
// Ordet hviler (med en lille hældning, så det lever) og drejer så en kvart omgang.
const step = (x: number) => {
  const k = Math.floor(x), f = x - k;
  return k + (f < 0.56 ? (f / 0.56) * 0.035 : 0.035 + 0.965 * smooth((f - 0.56) / 0.44));
};

type Rig = { el: HTMLElement; seen: boolean; draw: (turn: number) => void };

function letters(el: HTMLElement): Rig {
  const X: number[][] = JSON.parse(el.dataset.spid!);
  const row = el.querySelector<HTMLElement>('.spid__row')!;
  const cols = [...el.querySelectorAll<HTMLElement>('.spid__col')];
  const faces = cols.map((c) => [...c.querySelectorAll<HTMLElement>('.spid__face')]);
  const kick = cols.map(() => 0);
  el.classList.add('is-live');
  if (!isTouch()) row.addEventListener('pointermove', (e) => {
    const r = row.getBoundingClientRect();
    cols.forEach((_, i) => {
      const d = (e.clientX - r.left) / r.width - (i + 0.5) / cols.length;
      kick[i] = gsap.utils.clamp(-0.45, 0.45, kick[i] - (e.movementY / r.height) * Math.exp(-d * d * 60) * 0.6);
    });
  });
  return {
    el, seen: true,
    draw(turn) {
      cols.forEach((c, i) => {
        kick[i] *= 0.94;
        const r = step(Math.max(0, turn - i * LAG)) + kick[i];
        const k = Math.floor(r), t = r - k, a = (k + 4000) % 4, b = (a + 1) % 4;
        const x = X[a][i] + (X[b][i] - X[a][i]) * t - X[0][i];
        c.style.transform = `translate3d(${(x / 2).toFixed(4)}em,0,calc(var(--h) * -0.25em)) scale3d(0.5,0.5,0.5) rotateX(${(r * 90).toFixed(2)}deg)`;
        faces[i].forEach((f, j) => {
          const cos = Math.cos((r - j) * Math.PI / 2);
          f.style.opacity = cos <= 0.02 ? '0' : Math.min(1, 0.12 + cos).toFixed(3);
        });
      });
    },
  };
}

// Kyllingerne: krop, vinger og lår tegnes om, som om de drejer om stangen.
function chickens(el: HTMLElement): Rig {
  const birds = [...el.querySelectorAll<SVGElement>('[data-bird]')].map((b, i) => ({
    phase: i * 1.7,
    parts: [...b.querySelectorAll<SVGElement>('[data-a]')].map((p) => ({ p, a: +p.dataset.a!, r: +p.dataset.r!, back: p.dataset.back === '1' })),
  }));
  return {
    el, seen: true,
    draw(turn) {
      for (const { phase, parts } of birds) for (const { p, a, r, back } of parts) {
        const th = a + phase + turn * 0.9, c = Math.cos(th);
        const show = back ? c <= 0 : c > 0;
        p.style.visibility = show ? 'visible' : 'hidden';
        if (show) p.setAttribute('transform', `translate(0 ${(r * Math.sin(th)).toFixed(2)}) scale(1 ${(0.35 + 0.65 * Math.abs(c)).toFixed(3)})`);
      }
    },
  };
}

export function startSpid() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-spid-toggle]');
    if (prefersReducedMotion()) { btn?.remove(); return; }
    idle = 0;
    const rigs = [
      ...[...document.querySelectorAll<HTMLElement>('[data-spid]')].map(letters),
      ...[...document.querySelectorAll<HTMLElement>('[data-birds]')].map(chickens),
    ];
    const io = new IntersectionObserver((es) => es.forEach((e) => { const r = rigs.find((x) => x.el === e.target); if (r) r.seen = e.isIntersecting; }));
    rigs.forEach((r) => io.observe(r.el));
    const tick = (_t: number, dt: number) => {
      if (!stopped) idle += Math.min(dt, 50) / 1000 / SECONDS_PER_TURN;
      const turn = idle + scrollState().y / (innerHeight * 0.6);
      for (const r of rigs) if (r.seen) r.draw(turn);
    };
    gsap.ticker.add(tick);
    const sync = () => { if (btn) { btn.querySelectorAll('[data-t]').forEach((s) => (s.textContent = stopped ? 'Start spyddet' : 'Stop spyddet')); } };
    const toggle = () => { stopped = !stopped; sync(); };
    sync();
    btn?.addEventListener('click', toggle);
    return () => { gsap.ticker.remove(tick); io.disconnect(); btn?.removeEventListener('click', toggle); };
  });
}
