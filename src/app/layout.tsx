import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource-variable/inter';
import './style.css';
import { Nav } from '@/components/interactions';
import { Socials } from '@/components/portfolio';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  metadataBase: profile.siteUrl ? new URL(profile.siteUrl) : undefined,
  title: { default: `${profile.name} — Software Developer & Former CTO`, template: `%s — ${profile.name}` },
  description: profile.description,
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body>
    <a className="skip" href="#main">Skip to content</a><Nav />
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="footer shell"><span className="mark" aria-hidden="true">TN.</span><span>{profile.name} <span aria-hidden="true">·</span> {profile.location}</span><div className="actions"><Socials /></div></footer>
  </body></html>;
}
