import { ExperienceContent, Intro } from '@/components/portfolio';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Experience', 'Technical leadership at Ogrelix and computer science education in Chennai.', '/experience/');
export default function Experience() {
  return <><Intro label="Background" title="Experience & education." /><section className="shell section" aria-label="Experience and education timeline"><ExperienceContent /></section></>;
}
