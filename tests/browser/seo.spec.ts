import { expect, test } from '@playwright/test';
import { pageSeo, projectSeo } from '../../src/data/seo';

test.use({ javaScriptEnabled: false });

test('exported pages have unique metadata and factual crawlable content', async ({ page, request }) => {
  const pages = [...Object.entries(pageSeo), ...Object.entries(projectSeo).map(([slug, metadata]) => [`/projects/${slug}/`, metadata] as const)];
  const origin = process.env.PORTFOLIO_URL;
  const indexable = origin && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const [path, expected] of pages) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page).toHaveTitle(expected.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', expected.description);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'T N Magesh Portfolio');
    titles.add(expected.title);
    descriptions.add(expected.description);
    if (origin) {
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(path, origin).href);
      const image = await page.locator('meta[property="og:image"]').getAttribute('content');
      const imagePath = new URL(image!).pathname;
      expect((await request.get(imagePath)).ok()).toBe(true);
    }
    if (!indexable) await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    if (path === '/') {
      const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '{}')['@graph'];
      expect(graph.map((item: Record<string, unknown>) => item['@type'])).toEqual(['WebSite', 'ProfilePage']);
      expect(graph[1].mainEntity).toMatchObject({ '@type': 'Person', name: 'T N Magesh', jobTitle: 'Software Developer' });
    }
    if (path.startsWith('/projects/') && path !== '/projects/') {
      await expect(page.getByRole('heading', { name: 'Limitations' })).toBeVisible();
      const markup = await page.locator('script[type="application/ld+json"]').textContent() ?? '';
      const graph = JSON.parse(markup)['@graph'];
      expect(graph[0]['@type']).toMatch(/^(SoftwareApplication|SoftwareSourceCode)$/);
      if (origin) expect(graph[1].itemListElement.map((item: { position: number }) => item.position)).toEqual([1, 2, 3]);
      expect(markup).not.toMatch(/github\.com\/[^"\s]+\/smc-signal-engine/);
    }
  }
  expect(titles.size).toBe(pages.length);
  expect(descriptions.size).toBe(pages.length);
  const robots = await (await request.get('/robots.txt')).text();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  if (indexable) {
    expect(robots).toContain('User-Agent: GPTBot');
    expect(robots).toContain('User-Agent: Google-Extended');
    expect(sitemap.match(/<loc>/g)).toHaveLength(pages.length);
  } else {
    expect(robots).toContain('Disallow: /');
    expect(sitemap).not.toContain('<loc>');
  }
});
