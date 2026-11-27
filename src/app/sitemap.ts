import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { profile } from '@/data/profile';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!profile.siteUrl) return [];
  return ['/', '/about/', '/projects/', '/experience/', '/resume/', '/contact/', ...projects.map(({ slug }) => `/projects/${slug}/`)]
    .map((route) => ({ url: new URL(route, profile.siteUrl).href }));
}
