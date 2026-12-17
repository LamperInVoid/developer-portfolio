'use client';

import { Check, Copy, Download, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { ThemeSwitch } from './theme-switch';
import { MagneticLabel } from './motion-primitives';

const links = [['About', '/about/'], ['Work', '/projects/'], ['Experience', '/experience/'], ['LeetCode', '/leetcode/'], ['Resume', '/resume/'], ['Contact', '/contact/']];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="header">
      <div className="shell nav-row">
        <Link href="/" className="mark" aria-label="T N Magesh home" onClick={() => setOpen(false)}>TN.</Link>
        <button ref={toggle} className="nav-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="main-nav" aria-expanded={open} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); }} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="main-nav" aria-label="Main navigation" data-open={open} onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}>
          {links.map(([label, href]) => {
            const section = href.slice(0, -1);
            const current = pathname.replace(/\/$/, '') === section;
            return <Link key={href} href={href} aria-current={current ? 'page' : pathname.startsWith(href) ? 'location' : undefined} className={label === 'Contact' ? 'button' : 'nav-link'} data-magnetic={label === 'Contact' ? true : undefined} onClick={() => setOpen(false)}>{label === 'Contact' ? <MagneticLabel>{label}</MagneticLabel> : label}</Link>;
          })}
        </nav>
        <ThemeSwitch />
      </div>
    </header>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'failed'>('ready');
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }
  }
  return <div><button className="button light" onClick={copy} type="button" data-copied={state === 'copied'}>{state === 'copied' ? <Check /> : <Copy />} Copy email</button><span className="copy-status" role="status">{state === 'copied' ? 'Email copied' : state === 'failed' ? 'Select the address to copy it manually.' : ''}</span></div>;
}

export function ResumeDownload({ href, className = 'button' }: { href: string; className?: string }) {
  const [requested, setRequested] = useState(false);

  return <>
    <a className={className} href={href} download data-magnetic onClick={() => setRequested(true)}>
      <MagneticLabel>Download resume <Download /></MagneticLabel>
    </a>
    <span className="sr-only" role="status">{requested ? 'Resume download requested.' : ''}</span>
  </>;
}
