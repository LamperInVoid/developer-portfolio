import type { MetadataRoute } from 'next';
import { pageSeo, projectSeo } from '@/data/seo';
import { profile } from '@/data/profile';
import { indexable } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable || !profile.siteUrl) return [];
  return [...Object.keys(pageSeo), ...Object.keys(projectSeo).map(slug => `/projects/${slug}/`)]
    .map(path => ({ url: new URL(path, profile.siteUrl).href }));
}
