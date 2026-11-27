import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { experience, education } from '@/data/experience';
import { profile } from '@/data/profile';
import { projects, type Project } from '@/data/projects';
import { skills } from '@/data/skills';
import { showcases } from '@/data/showcases';
import { ProjectMedia } from './project-media';
import { CopyEmail } from './interactions';
import { MagneticLabel, MaskedLine, TechnologyMarquee } from './motion-primitives';

export function Socials() {
  return <>{profile.github && <a className="text-link" href={profile.github} data-magnetic><MagneticLabel>GitHub <ArrowUpRight /></MagneticLabel></a>}{profile.linkedin && <a className="text-link" href={profile.linkedin}>LinkedIn <ArrowUpRight /></a>}</>;
}

export function Intro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <header className="shell page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1>{children && <div className="lede">{children}</div>}</header>;
}

export function Diagram({ project }: { project: Project }) {
  return <figure className="diagram" data-reveal="diagram">
    <figcaption className="eyebrow">Technical diagram</figcaption>
    <ol>{project.flow.map((step, index) => <li key={step}><span>{step}</span>{index < project.flow.length - 1 && <ArrowDownRight aria-hidden="true" />}</li>)}</ol>
  </figure>;
}

export function ProjectVisual({ project, full = false }: { project: Project; full?: boolean }) {
  const showcase = showcases[project.slug];
  if (showcase) return <ProjectMedia media={showcase} title={project.title} compact={!full} />;
  if (!project.image) return <Diagram project={project} />;
  const { src, alt, width, height, caption } = project.image;
  return <figure className={['project-visual', full && 'full', width < height && 'portrait'].filter(Boolean).join(' ')} data-reveal="visual">
    <div className="image-mask"><Image src={src} alt={alt} width={width} height={height} loading="lazy" /></div>
    <figcaption className="eyebrow">{caption}</figcaption>
  </figure>;
}

export function Stack({ stack }: { stack: string[] }) {
  return <ul className="tags" aria-label="Technologies">{stack.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectGrid() {
  return <div className="project-grid">{projects.map((project, index) =>
    <article className={index === 0 ? 'project-card flagship' : 'project-card'} key={project.slug} data-reveal="card">
      <div className="project-copy">
        <p className="eyebrow">{project.category}</p>
        <h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <p className="achievement">{project.achievement}</p>
        <p className="status">{project.status}</p>
        <Stack stack={project.stack} />
        <div className="actions">
          <Link className="text-link" href={`/projects/${project.slug}/`} aria-label={`Read case study for ${project.title}`} data-magnetic><MagneticLabel>Read case study <ArrowRight /></MagneticLabel></Link>
          {project.url && <a className="text-link" href={project.url} data-magnetic><MagneticLabel>GitHub <ArrowUpRight /></MagneticLabel></a>}
        </div>
      </div>
      <ProjectVisual project={project} />
    </article>)}</div>;
}

export function ExperienceContent() {
  return <div className="timeline">
    <article data-reveal="timeline"><p className="eyebrow">{experience.dates} / {experience.location}</p><div><h3>{experience.company}</h3><p className="role">{experience.role}</p><ul>{experience.details.map((item) => <li key={item}>{item}</li>)}</ul></div></article>
    <article data-reveal="timeline"><p className="eyebrow">{education.dates} / {education.location}</p><div><h3>{education.school}</h3><p className="role">{education.program} · CGPA {education.cgpa}</p><p className="small">Relevant coursework</p><Stack stack={education.coursework} /></div></article>
  </div>;
}

export function SkillsContent() {
  return <><p className="lede">The case studies show hands-on work with Python, WPF, Flutter, Firebase and research tooling. Coursework and ongoing study cover core computer science, Agile and AI/ML fundamentals.</p>
    <TechnologyMarquee />
    <dl className="skills-grid" data-reveal="soft">{skills.map(([name, list]) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}</dl></>;
}

export function ResearchContent() {
  return <article className="research"><h3>U-Net Based Worker Detection</h3><p>An academic industrial safety computer vision project exploring worker segmentation and detection of safety-related visual conditions.</p><Stack stack={['Python', 'Computer vision', 'Deep learning', 'U-Net']} /></article>;
}

export function ContactContent({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2';
  return <section className="contact-block"><div className="shell contact-inner">
    <div data-reveal="contact"><p className="eyebrow">Contact</p><Heading><MaskedLine>Let&apos;s build</MaskedLine><MaskedLine>something.</MaskedLine></Heading><p>I&apos;m interested in software engineering opportunities, challenging technical problems and meaningful collaborations.</p></div>
    <div className="contact-actions"><a className="text-link email" href={`mailto:${profile.email}`} data-magnetic><MagneticLabel>{profile.email} <ArrowUpRight /></MagneticLabel></a><CopyEmail email={profile.email} /><Socials /></div>
  </div></section>;
}

export function JsonLd({ value }: { value: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }} />;
}
