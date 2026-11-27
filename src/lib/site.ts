import type { Metadata } from 'next';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { hasLocalResume } from '@/data/local-assets';
import { profile } from '@/data/profile';

export const hasResume = hasLocalResume || existsSync(join(process.cwd(), 'public', profile.resume.slice(1)));

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = profile.siteUrl ? new URL(path, profile.siteUrl).href : undefined;
  const images = profile.siteUrl ? [new URL('/social.png', profile.siteUrl).href] : undefined;
  return {
    title, description, alternates: canonical ? { canonical } : undefined,
    openGraph: { title, description, url: canonical, type: 'website', images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
  };
}
