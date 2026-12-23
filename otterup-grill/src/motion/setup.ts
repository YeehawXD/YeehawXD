import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isMobile, onPage, onScroll, prefersReducedMotion, setTransition } from '../engine';
import { startSpid } from './spid';
import { startStatus } from './status';

export function setupMotion() {
  // Sideskift: fem plader drejer om hver sit spyd og lukker for den gamle side.
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 })
      .fromTo(c.querySelectorAll('.curtain__slat'), { rotateX: -90 }, { rotateX: 0, duration: 0.6, ease: 'power3.inOut', stagger: 0.05 }),
    enter: (c) => gsap.timeline()
      .to(c.querySelectorAll('.curtain__slat'), { rotateX: 90, duration: 0.65, ease: 'power3.inOut', stagger: 0.05 })
      .set(c, { autoAlpha: 0 }),
  });

  // Skiltet i toppen går af vejen, når man læser nedad, og kommer tilbage, når man ruller op.
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('head-away', y > 200 && y > last);
    last = y;
  });

  startSpid();
  startStatus();

  onPage(() => {
    if (prefersReducedMotion()) return;
    // Alt, der dukker op, drejer ind om en vandret akse.
    document.querySelectorAll<HTMLElement>('[data-turn]').forEach((el) => {
      gsap.fromTo(el, { rotateX: -75, autoAlpha: 0, transformPerspective: 900, transformOrigin: '50% 0%' }, {
        rotateX: 0, autoAlpha: 1, duration: 0.9, ease: ease.out, delay: +(el.dataset.turn || 0), clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      });
    });
    // Bøfsandwichen samles, lag for lag, og så kommer sovsen.
    const burger = document.querySelector('[data-stack]');
    if (burger) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: burger, start: 'top 85%', end: 'center 52%', scrub: 0.6 } });
      burger.querySelectorAll<SVGElement>('[data-layer]').forEach((l) => tl.from(l, { y: +l.dataset.layer! * (isMobile() ? 0.3 : 0.75), ease: 'power2.in', duration: 1 }, 0));
      tl.from(burger.querySelector('[data-sauce]'), { scaleY: 0, transformOrigin: '50% 0%', duration: 0.7, ease: 'power1.out' }, 1);
      tl.from(burger.querySelectorAll('[data-crumb]'), { y: -190, autoAlpha: 0, stagger: 0.012, duration: 0.4, ease: 'power1.in' }, 1.35);
    }
    // Remouladen lægges på hotdoggen, mens man ruller.
    const rem = document.querySelector('[data-squeeze]');
    if (rem) gsap.fromTo(rem, { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% 0% -20% 0%)', ease: 'none', scrollTrigger: { trigger: rem.closest('section'), start: 'top 75%', end: 'top 5%', scrub: 0.5 } });
    // Dagens stang fyldes frem til bestillingsfristen.
    const fill = document.querySelector('[data-day-fill]');
    if (fill) gsap.from(fill, { '--grow': 0, ease: ease.inOut, duration: 1.4, scrollTrigger: { trigger: fill, start: 'top 80%', once: true } });
    ScrollTrigger.refresh();
  });

  // Menuens afsnit: marker det, man er nået til, og hold det synligt i listen på mobilen.
  onPage(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.cats a')];
    if (!links.length) return;
    const list = links[0].closest('ul')!;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const a = links.find((l) => l.hash === `#${e.target.id}`)!;
      if (!e.isIntersecting) { a.removeAttribute('aria-current'); return; }
      a.setAttribute('aria-current', 'true');
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - 16, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }), { rootMargin: '-30% 0px -69% 0px' });
    document.querySelectorAll('.sec').forEach((s) => io.observe(s));
    return () => io.disconnect();
  });
}
