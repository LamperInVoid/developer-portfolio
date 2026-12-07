import Link from 'next/link';
import { ExperienceContent, Intro } from '@/components/portfolio';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/experience/');
export default function Experience() {
  return <><Intro label="Background" title="Experience & education." /><section className="shell section" aria-label="Experience and education timeline"><h2 className="sr-only">Professional and academic background</h2><ExperienceContent /><Link className="text-link" href="/projects/">Explore supporting engineering work</Link></section></>;
}
