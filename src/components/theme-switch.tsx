'use client';

import { Moon, Sun } from 'lucide-react';
import { useRef, useSyncExternalStore, type MouseEvent } from 'react';
import { themeColors, themeKey, type Theme } from '@/lib/theme';

const change = 'portfolio-theme-change';
const readTheme = (): Theme => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
const readServerTheme = (): Theme => 'light';

function subscribe(listener: () => void) {
  window.addEventListener(change, listener);
  return () => window.removeEventListener(change, listener);
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme]);
  try { localStorage.setItem(themeKey, theme); } catch { /* The current document still switches. */ }
  window.dispatchEvent(new Event(change));
}

export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, readTheme, readServerTheme);
  const pending = useRef(false);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (pending.current) return;
    const next = readTheme() === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme(next);
      return;
    }

    const root = document.documentElement;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    root.style.setProperty('--theme-origin', `${x}px ${y}px`);
    root.style.setProperty('--theme-radius', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    root.setAttribute('data-theme-transition', '');
    pending.current = true;

    const cleanup = () => {
      pending.current = false;
      root.removeAttribute('data-theme-transition');
      root.style.removeProperty('--theme-origin');
      root.style.removeProperty('--theme-radius');
    };

    try {
      const transition = document.startViewTransition(() => applyTheme(next));
      void transition.ready.catch(() => {});
      void transition.finished.then(cleanup, () => {
        applyTheme(next);
        cleanup();
      });
    } catch {
      applyTheme(next);
      cleanup();
    }
  }

  return <div className="theme-control">
    <button className="theme-switch" type="button" role="switch" aria-label="Dark mode" aria-checked={theme === 'dark'} aria-describedby="theme-tooltip" onClick={toggle}>
      <span className="theme-indicator" aria-hidden="true" />
      <Sun className="theme-sun" aria-hidden="true" />
      <Moon className="theme-moon" aria-hidden="true" />
    </button>
    <span id="theme-tooltip" role="tooltip" className="theme-tooltip">{theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}</span>
  </div>;
}
