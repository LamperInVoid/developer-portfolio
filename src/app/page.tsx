import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { ContactContent, ExperienceContent, JsonLd, ProjectGrid, ResearchContent, SkillsContent, Socials } from '@/components/portfolio';
import { LeetCodeDashboard } from '@/components/leetcode';
import { ResumeDownload } from '@/components/interactions';
import { MagneticLabel, MaskedLine } from '@/components/motion-primitives';
import { profile, statistics } from '@/data/profile';
import { profileData } from '@/lib/structured-data';
import { hasResume, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/');

export default function Home() {
  return <>
    <JsonLd value={profileData()} />
    <section className="shell hero">
      <p className="eyebrow hero-label"><span className="hero-square" />Software developer / Chennai, India</p>
      <div className="hero-grid">
        <h1><MaskedLine muted>Hello, I&apos;m</MaskedLine><MaskedLine>{profile.name}.</MaskedLine></h1>
        <div className="hero-summary"><h2><MaskedLine>Building software.</MaskedLine><MaskedLine>Exploring intelligence.</MaskedLine></h2><p>{profile.intro}</p></div>
      </div>
      <div className="actions hero-actions">
        <Link href="#work" className="button" data-magnetic><MagneticLabel>Explore my work <ArrowDownRight /></MagneticLabel></Link>
        {hasResume ? <ResumeDownload href={profile.resume} className="button light" /> : <Link className="button light" href="/resume/" data-magnetic><MagneticLabel>Resume <ArrowUpRight /></MagneticLabel></Link>}
        <Socials />
        {profile.available && <span className="status available">Available for work</span>}
      </div>
    </section>
    <section className="shell" aria-label="Portfolio statistics"><dl className="stat-grid">{statistics.map((stat) => <div key={stat.label} data-count><dt>{stat.label}</dt><dd><span className="sr-only">{stat.value}</span><span aria-hidden="true" className="stat-glyphs"><span className="stat-width">{stat.value}</span><span data-count-display>{stat.value}</span></span></dd><dd className="stat-note">{stat.evidence}</dd></div>)}</dl></section>
    <section className="shell section" id="work"><div className="section-heading" data-reveal="heading"><div><p className="eyebrow">Portfolio</p><h2>Selected work.</h2></div><p>Software across desktop, mobile and quantitative research.</p></div><ProjectGrid /></section>
    <section className="shell section"><div className="section-heading" data-reveal="heading"><div><p className="eyebrow">Background</p><h2>Experience & education.</h2></div><Link className="text-link" href="/experience/">View experience <ArrowUpRight /></Link></div><ExperienceContent /></section>
    <section className="shell section"><div className="section-heading" data-reveal="heading"><h2>Technical skills.</h2></div><SkillsContent /></section>
    <section className="shell section"><div className="section-heading" data-reveal="heading"><h2>Academic research.</h2></div><ResearchContent /></section>
    <section className="shell section"><LeetCodeDashboard /></section>
    <ContactContent />
  </>;
}
