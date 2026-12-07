import Link from 'next/link';
import Image from 'next/image';
import { Intro, ResearchContent, SkillsContent } from '@/components/portfolio';
import { profile } from '@/data/profile';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/about/');

export default function About() {
  return <><Intro label="About" title={`I’m ${profile.name}.`}><p>{profile.intro}</p></Intro>
    <section className="shell section about-body"><h2>Engineering interests.</h2><div className="prose">
      {profile.photo && <Image {...profile.photo} alt={profile.name} />}
      <p>As CTO at Ogrelix, I coordinated software development and contributed to architecture, mobile applications and backend implementation. That experience informs how I approach technical decisions, reviews and handoffs.</p>
      <p>I enjoy building tools that make complex behavior easier to inspect and test. I’m developing that interest through offline research systems, while continuing to learn about intelligent systems and applied computer vision.</p>
    <p>See the <Link className="text-link" href="/projects/">software engineering case studies</Link> for implementation details and test evidence.</p></div></section>
    <section className="shell section" id="technical-skills"><h2>Technical skills.</h2><SkillsContent /></section>
    <section className="shell section"><h2>Academic research.</h2><ResearchContent /></section></>;
}
