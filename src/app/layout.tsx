import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource-variable/inter';
import './style.css';
import './motion.css';
import './showcase.css';
import './theme.css';
import { initializeTheme } from '@/lib/theme';
import { ArrowUp } from 'lucide-react';
import { SiteMotion } from '@/components/site-motion';
import { Nav } from '@/components/interactions';
import { Socials } from '@/components/portfolio';
import { indexable } from '@/lib/site';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  metadataBase: profile.siteUrl ? new URL(profile.siteUrl) : undefined,
  title: { default: `${profile.name} — Software Developer & Former CTO`, template: `%s — ${profile.name}` },
  description: profile.description,
  robots: indexable ? undefined : { index: false, follow: false },
  verification: indexable ? {
    google: process.env.PORTFOLIO_GOOGLE_VERIFICATION?.trim() || undefined,
    other: process.env.PORTFOLIO_BING_VERIFICATION?.trim() ? { 'msvalidate.01': process.env.PORTFOLIO_BING_VERIFICATION.trim() } : undefined,
  } : undefined,
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html id="top" lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}><head>
    <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
  </head><body>
    <noscript><style>{'.theme-control{display:none}@media (max-width:760px){.header .nav-toggle{display:none}.header #main-nav{position:static;display:flex;padding:0;border:0}.nav-row{flex-wrap:wrap;gap:.75rem;padding-block:.65rem}}'}</style></noscript>
    <SiteMotion />
    <a className="skip" href="#main">Skip to content</a><Nav />
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="footer shell" data-reveal="soft"><span className="mark" aria-hidden="true">TN.</span><span>{profile.name} <span aria-hidden="true">·</span> {profile.location}</span><div className="actions"><Socials /><a className="text-link" href="#top">Back to top <ArrowUp /></a></div></footer>
  </body></html>;
}
