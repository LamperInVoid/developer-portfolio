import Link from 'next/link';
import { ResumeDownload } from '@/components/interactions';
import { Intro } from '@/components/portfolio';
import { profile } from '@/data/profile';
import { hasResume, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/resume/');

export default function Resume() {
  return <><Intro label="Resume" title={profile.name}><p>{profile.title} · {profile.location}</p></Intro>
    <section className="shell resume-content" aria-label="Resume PDF">{hasResume ? <>
      <div className="actions"><ResumeDownload href={profile.resume} /><a className="button light" href={profile.resume}>Open printable PDF</a></div>
      <iframe src={profile.resume} title={`Resume of ${profile.name}`} />
      <p className="small resume-note">To print, open the PDF and use the viewer’s Print command.</p>
    </> : <p>The public PDF is currently unavailable. <a className="text-link" href={`mailto:${profile.email}`}>Request a copy by email.</a></p>}<div className="actions"><Link className="text-link" href="/experience/">Professional experience and education</Link><Link className="text-link" href="/about/#technical-skills">Technical skills</Link></div></section></>;
}
