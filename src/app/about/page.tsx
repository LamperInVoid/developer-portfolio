import Image from 'next/image';
import { Intro, ResearchContent, SkillsContent } from '@/components/portfolio';
import { profile } from '@/data/profile';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('About', 'Software engineering, technical leadership and research interests.', '/about/');

export default function About() {
  return <><Intro label="About" title={`I’m ${profile.name}.`}><p>{profile.intro}</p></Intro>
    <section className="shell section about-body"><h2>Engineering interests.</h2><div className="prose">
      {profile.photo && <Image {...profile.photo} alt={profile.name} />}
      <p>As CTO at Ogrelix, I coordinated software development and contributed to architecture, mobile applications and backend implementation. That experience informs how I approach technical decisions, reviews and handoffs.</p>
      <p>I enjoy building tools that make complex behavior easier to inspect and test. I’m developing that interest through offline research systems, while continuing to learn about intelligent systems and applied computer vision.</p>
    </div></section>
    <section className="shell section"><h2>Technical skills.</h2><SkillsContent /></section>
    <section className="shell section"><h2>Academic research.</h2><ResearchContent /></section></>;
}
