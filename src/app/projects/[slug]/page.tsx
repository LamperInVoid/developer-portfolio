import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Diagram, Intro, JsonLd, ProjectVisual, Stack } from '@/components/portfolio';
import { projectBySlug, projects } from '@/data/projects';
import { profile } from '@/data/profile';
import { pageMetadata } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();
  return pageMetadata(project.title, project.summary, `/projects/${project.slug}/`);
}

export default async function CaseStudy({ params }: Props) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();
  const details = [
    ['Problem statement', project.problem], ['Engineering objectives', project.objectives],
    ['Architecture', project.architecture], ['Implementation', project.implementation],
    ['Technical decisions', project.decisions], ['Challenges and solutions', project.challenges],
    ['Automated testing', project.testing],
  ];

  return <article>
    <JsonLd value={{ '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: project.title, description: project.summary, codeRepository: project.url, author: { '@type': 'Person', name: profile.name }, programmingLanguage: project.stack[0] }} />
    <Intro label={project.category} title={project.title}><p>{project.summary}</p><p className="status">{project.status}</p><Stack stack={project.stack} /></Intro>
    {project.slug === 'smc-signal-engine' && <nav className="shell case-index" aria-label="Case study sections">
      <a href="#architecture" className="text-link">Causal architecture</a>
      <a href="#implementation" className="text-link">Replay and evaluation</a>
      <a href="#verified-results" className="text-link">Verified results</a>
    </nav>}
    <div className="shell case-visual"><ProjectVisual full project={project} /></div>
    <div className="shell case-details">
      {details.map(([name, body]) => <section key={name} id={name.toLowerCase().replaceAll(" ", "-")} className="detail-row" data-reveal="timeline"><h2>{name}</h2><div><p>{body}</p>{name === 'Architecture' && project.image && <Diagram project={project} />}</div></section>)}
      <section id="verified-results" className="detail-row" data-reveal="timeline"><h2>Verified results</h2><ul>{project.results.map((result) => <li key={result}>{result}</li>)}</ul></section>
      <section className="detail-row" data-reveal="timeline"><h2>Limitations</h2><p>{project.limitations}</p></section>
      <section className="detail-row" data-reveal="timeline"><h2>Future development</h2><p>{project.future}</p></section>
      <section className="detail-row" data-reveal="timeline"><h2>Repository information</h2><dl className="repo-details"><div><dt>Repository</dt><dd><code>{project.slug}</code></dd></div><div><dt>Validated commit</dt><dd><code>{project.commit}</code></dd></div>{project.milestone && <div><dt>Milestone</dt><dd>{project.milestone}</dd></div>}{project.license && <div><dt>License</dt><dd>{project.license}</dd></div>}{project.url && <div><dt>Source</dt><dd><a className="text-link" href={project.url}>GitHub <ArrowUpRight /></a></dd></div>}</dl></section>
      <Link href="/projects/" className="text-link back"><ArrowLeft /> All projects</Link>
    </div>
  </article>;
}
