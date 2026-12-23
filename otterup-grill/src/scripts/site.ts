import { clock, site } from '../data/site';

const $$ = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

// Åbent eller lukket lige nu, altid efter dansk tid.
function paintStatus() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Copenhagen', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const h = +p.hour + +p.minute / 60;
  const closed = site.closedDates.includes(`${p.year}-${p.month}-${p.day}`);
  const open = !closed && h >= site.opens && h < site.closes;
  const line = closed ? 'Lukket i dag'
    : open ? `Åbent nu, til kl. ${clock(site.closes)}`
    : h < site.opens ? `Åbner i dag kl. ${clock(site.opens)}`
    : 'Lukket for i dag';
  $$('[data-status]').forEach((e) => { e.textContent = line; });
  document.documentElement.classList.toggle('is-open', open);
  // Hvor langt er vi på dagen? Den mørke streg under Åbningstider.
  const nu = closed ? 0 : Math.min(Math.max((h - site.opens) / (site.closes - site.opens), 0), 1);
  document.querySelector<HTMLElement>('[data-dag]')?.style.setProperty('--nu', `${nu * 100}%`);
}
paintStatus();
setInterval(paintStatus, 30_000);

// Topmenu på mobil
const toggle = document.querySelector<HTMLButtonElement>('.head__toggle')!;
const nav = document.querySelector<HTMLElement>('#nav')!;
const setNav = (open: boolean) => { nav.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', String(open)); };
toggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
nav.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setNav(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); toggle.focus(); } });

// Markér det afsnit, man er nået til
const links = $$<HTMLAnchorElement>('#nav a');
const sections = $$('.hero, main > section[id]');
if (sections.length > 1) {
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      const id = e.target.id || 'forside';
      links.forEach((a) => (a.hash === `#${id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    }
  }, { rootMargin: '-45% 0px -54% 0px' });
  sections.forEach((s) => seen.observe(s));
}

// Menukortets faner. Uden JavaScript er de almindelige links, og alle kategorier vises.
const list = document.querySelector<HTMLElement>('.tabs');
if (list) {
  const tabs = $$<HTMLAnchorElement>('.tabs a');
  const panels = $$('.panel');
  const wide = matchMedia('(min-width: 56rem)');
  list.setAttribute('role', 'tablist');
  const orient = () => list.setAttribute('aria-orientation', wide.matches ? 'vertical' : 'horizontal');
  orient();
  wide.addEventListener('change', orient);
  tabs.forEach((t, i) => { t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', panels[i].id); });
  panels.forEach((p, i) => { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', tabs[i].id); });

  const show = (n: number) => {
    tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === n)); t.tabIndex = i === n ? 0 : -1; });
    panels.forEach((p, i) => p.classList.toggle('is-active', i === n));
    if (!wide.matches) list.scrollTo({ left: tabs[n].offsetLeft - (list.clientWidth - tabs[n].offsetWidth) / 2, behavior: 'smooth' });
  };
  const pick = (n: number) => {
    show(n);
    try { history.replaceState(null, '', tabs[n].hash); } catch { /* siden er vist inde i en anden side */ }
    // Er man langt nede i en lang kategori, begynder den nye fra toppen.
    if (panels[n].getBoundingClientRect().top < 0) panels[n].scrollIntoView({ behavior: 'instant' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); pick(i); });
    t.addEventListener('keydown', (e) => {
      const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined && e.key !== ' ') return;
      e.preventDefault();
      const to = ((n ?? i) + tabs.length) % tabs.length;
      pick(to);
      tabs[to].focus({ preventScroll: true });
    });
  });
  // Links direkte til en kategori, fx /#kylling
  const fromHash = (jump: boolean) => {
    const n = panels.findIndex((p) => `#${p.id}` === location.hash);
    if (n >= 0 || jump) show(Math.max(n, 0));
    if (n >= 0) panels[n].scrollIntoView({ behavior: 'instant' });
  };
  fromHash(true);
  addEventListener('hashchange', () => fromHash(false));
}
