import type { ReactNode } from 'react';

export function MaskedLine({ children, muted }: { children: ReactNode; muted?: boolean }) {
  return <span className={muted ? 'mask-line muted-line' : 'mask-line'}><span>{children}</span></span>;
}

export function MagneticLabel({ children }: { children: ReactNode }) {
  return <span className="magnetic-label">{children}</span>;
}

const technologies = ['Python', 'C#', 'TypeScript', 'JavaScript', 'Dart', '.NET', 'Flutter', 'WPF', 'Node.js', 'Firebase', 'SQLite', 'NumPy', 'pandas'];

export function TechnologyMarquee() {
  return <div className="technology-strip">
    <input className="marquee-switch" type="checkbox" id="pause-technologies" />
    <label className="marquee-control" htmlFor="pause-technologies">Pause technology strip</label>
    <div className="marquee-window" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => <div className="marquee-group" key={copy}>{technologies.map((name) => <span key={name}>{name}</span>)}</div>)}
      </div>
    </div>
  </div>;
}
