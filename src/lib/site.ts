import type { Metadata } from 'next';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { hasLocalResume } from '@/data/local-assets';
import { profile } from '@/data/profile';
import { pageSeo, projectSeo } from '@/data/seo';

export const hasResume = hasLocalResume || existsSync(join(process.cwd(), 'public', profile.resume.slice(1)));
export const indexable = Boolean(profile.siteUrl) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');

export function absolute(path: string) {
  return profile.siteUrl ? new URL(path, profile.siteUrl).href : undefined;
}

export function pageMetadata(path: keyof typeof pageSeo): Metadata {
  return makeMetadata(pageSeo[path], path);
}

export function projectMetadata(slug: keyof typeof projectSeo): Metadata {
  return makeMetadata(projectSeo[slug], `/projects/${slug}/`, `/social/${slug}.png`);
}

function makeMetadata({ title, description }: { title: string; description: string }, path: string, image = '/social/home.png'): Metadata {
  const canonical = absolute(path);
  const url = absolute(image);
  const images = url ? [{ url, width: 1200, height: 630, alt: title }] : undefined;
  return {
    title: { absolute: title }, description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: { title, description, url: canonical, type: 'website', siteName: `${profile.name} Portfolio`, images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
  };
}
