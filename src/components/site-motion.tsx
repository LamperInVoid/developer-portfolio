'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

let opened = false;

export function SiteMotion() {
  const path = usePathname();
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.querySelector('main');
    const bar = progress.current;
    if (!main || !bar) return;
    const header = document.querySelector('.header');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    const hero = main.querySelector<HTMLElement>('.hero');
    const featured = main.querySelector<HTMLElement>('.flagship .project-visual');
    const intro = document.querySelector<HTMLElement>('.opening-mark');
    const frames = new Set<number>();
    const counting = new Map<HTMLElement, string>();
    let scrollFrame = 0;
    let pointerFrame = 0;
    let target: HTMLElement | undefined;

    function frame(callback: FrameRequestCallback) {
      const id = requestAnimationFrame((time) => {
        frames.delete(id);
        callback(time);
      });
      frames.add(id);
      return id;
    }

    function updateScroll() {
      scrollFrame = 0;
      const height = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${height > 0 ? Math.min(1, scrollY / height) : 0})`;
      header?.toggleAttribute('data-compact', scrollY > 48);
      if (featured && pointer.matches && !reduced.matches) {
        const rect = featured.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight) {
          const offset = ((rect.top + rect.height / 2) / innerHeight - .5) * -14;
          featured.style.setProperty('--image-drift', `${offset}px`);
        }
      }
    }

    function queueScroll() {
      if (!scrollFrame) scrollFrame = frame(updateScroll);
    }

    function count(element: HTMLElement) {
      const display = element.querySelector<HTMLElement>('[data-count-display]');
      const final = display?.textContent ?? '';
      if (!display || !/^\d+(?:\.\d+)?%?$/.test(final)) return;
      const value = Number.parseFloat(final);
      const digits = final.includes('.') ? 1 : 0;
      counting.set(display, final);
      const start = performance.now();
      function tick(now: number) {
        if (!display) return;
        const t = reduced.matches ? 1 : Math.min(1, (now - start) / 540);
        const number = value * (1 - (1 - t) ** 3);
        display.textContent = t === 1 ? final : number.toFixed(digits).padStart(final === '05' ? 2 : 0, '0') + (final.endsWith('%') ? '%' : '');
        if (t < 1) frame(tick);
        else counting.delete(display);
      }
      frame(tick);
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (target.classList.contains('technology-strip')) {
          target.toggleAttribute('data-in-view', isIntersecting);
          continue;
        }
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches) continue;
        target.classList.add('motion-entered');
        if (target instanceof HTMLElement && target.hasAttribute('data-count')) count(target);
      }
    }, { rootMargin: '0px 0px -5% 0px' });

    const items = document.querySelectorAll('[data-reveal], [data-count], .technology-strip');
    if (!reduced.matches) items.forEach((item) => observer.observe(item));
    if (!opened && hero && performance.now() < 950 && window.scrollY < 16 && !location.hash && !reduced.matches) {
      let seen = false;
      try {
        seen = sessionStorage.getItem('portfolio-opening') === '1';
        sessionStorage.setItem('portfolio-opening', '1');
      } catch { /* In-memory fallback for restricted storage. */ }
      if (!seen) intro?.classList.add('opening-play');
    }
    opened = true;

    function resetPointer() {
      target?.style.removeProperty('--magnet-x');
      target?.style.removeProperty('--magnet-y');
      target = undefined;
      hero?.style.removeProperty('--spot-x');
      hero?.style.removeProperty('--spot-y');
    }

    function move(event: PointerEvent) {
      if (!pointer.matches || reduced.matches || event.pointerType !== 'mouse') return;
      const next = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-magnetic]') : null;
      if (target !== next) {
        target?.style.removeProperty('--magnet-x');
        target?.style.removeProperty('--magnet-y');
        target = next ?? undefined;
      }
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        if (!pointer.matches || reduced.matches) return;
        if (target) {
          const rect = target.getBoundingClientRect();
          target.style.setProperty('--magnet-x', `${((event.clientX - rect.left) / rect.width - .5) * 12}px`);
          target.style.setProperty('--magnet-y', `${((event.clientY - rect.top) / rect.height - .5) * 10}px`);
        }
        if (hero?.contains(event.target as Node)) {
          const rect = hero.getBoundingClientRect();
          hero.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
          hero.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
        }
      });
    }

    const resize = new ResizeObserver(queueScroll);
    resize.observe(main);
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', resetPointer);
    pointer.addEventListener('change', resetPointer);
    reduced.addEventListener('change', resetPointer);
    window.addEventListener('scroll', queueScroll, { passive: true });
    updateScroll();
    return () => {
      observer.disconnect();
      resize.disconnect();
      frames.forEach(cancelAnimationFrame);
      counting.forEach((final, display) => { display.textContent = final; });
      cancelAnimationFrame(pointerFrame);
      window.removeEventListener('scroll', queueScroll);
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', resetPointer);
      pointer.removeEventListener('change', resetPointer);
      reduced.removeEventListener('change', resetPointer);
      resetPointer();
      intro?.classList.remove('opening-play');
    };
  }, [path]);

  return <>
    <div className="reading-progress" ref={progress} aria-hidden="true" />
    <div className="opening-mark" aria-hidden="true"><span>TN.</span><i /></div>
  </>;
}
