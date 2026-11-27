import { Intro, ProjectGrid } from '@/components/portfolio';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Work', 'Five case studies covering application development, testing and quantitative research.', '/projects/');

export default function Work() {
  return <><Intro label="Portfolio" title="Selected work."><p>Five projects spanning Windows, mobile, backend and quantitative research. Each case study documents the implementation, validation and remaining limits.</p></Intro><section className="shell section all-projects" aria-label="Project case studies"><ProjectGrid /></section></>;
}
