import { Download } from 'lucide-react';
import { Intro } from '@/components/portfolio';
import { profile } from '@/data/profile';
import { hasResume, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Resume', 'View or download the public resume of T N Magesh.', '/resume/');

export default function Resume() {
  return <><Intro label="Resume" title={profile.name}><p>{profile.title} · {profile.location}</p></Intro>
    <section className="shell resume-content" aria-label="Resume PDF">{hasResume ? <>
      <div className="actions"><a className="button" href={profile.resume} download>Download resume <Download /></a><a className="button light" href={profile.resume}>Open printable PDF</a></div>
      <iframe src={profile.resume} title={`Resume of ${profile.name}`} />
      <p className="small resume-note">To print, open the PDF and use the viewer’s Print command.</p>
    </> : <p>The public PDF is currently unavailable. <a className="text-link" href={`mailto:${profile.email}`}>Request a copy by email.</a></p>}</section></>;
}
