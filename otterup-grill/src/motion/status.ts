// Åbent eller lukket lige nu, altid efter dansk tid uanset hvor den besøgende er.
import { gsap } from 'gsap';
import { clock, site } from '../data/site';
import { onPage } from '../engine';

function now() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Copenhagen', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, h: +p.hour + +p.minute / 60, text: `${+p.hour}.${p.minute}` };
}

export function startStatus() {
  onPage(() => {
    const paint = () => {
      const t = now();
      const closed = site.closedDates.includes(t.date);
      const open = !closed && t.h >= site.opens && t.h < site.closes;
      const line = closed ? 'Lukket i dag' : open ? `Åbent nu, til kl. ${clock(site.closes)}` : t.h < site.opens ? `Åbner i dag kl. ${clock(site.opens)}` : `Lukket nu, åbner kl. ${clock(site.opens)}`;
      document.querySelectorAll('[data-status]').forEach((e) => { if (e.textContent !== line) e.textContent = line; });
      document.documentElement.classList.toggle('is-open', open);
      const { orderBy, ready } = site.chicken;
      const bird = closed ? 'Vi har lukket i dag.'
        : t.h < orderBy ? `Klokken er ${t.text}. Du kan stadig nå at bestille til i aften.`
        : t.h < ready ? `Klokken er ${t.text}. Ring og hør, om der er en kylling i overskud.`
        : t.h < site.closes ? `Klokken er ${t.text}. Dagens kyllinger skulle være klar, så ring og hør, om der er flere.`
        : 'Vi har lukket for i dag. Ring i morgen inden kl. 15.';
      document.querySelectorAll('[data-bird-status]').forEach((e) => { if (e.textContent !== bird) e.textContent = bird; });
      const m = document.querySelector<HTMLElement>('[data-now]');
      if (m) { m.hidden = !open; m.style.setProperty('--p', String((t.h - site.opens) / (site.closes - site.opens))); m.querySelector('span')!.textContent = `Nu ${t.text}`; }
    };
    paint();
    const again = gsap.delayedCall(30, function loop() { paint(); again.restart(true); });
  });
}
