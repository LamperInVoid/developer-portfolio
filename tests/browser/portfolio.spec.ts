import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [
  '/leetcode/',
  '/', '/about/', '/projects/', '/experience/', '/resume/', '/contact/',
  '/projects/smc-signal-engine/', '/projects/spotlight-windows/', '/projects/opening-range-scanner/',
  '/projects/daily-quotes-ai/', '/projects/nvidia-quantitative-agent/',
];

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`all routes fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      expect((await page.goto(route))?.status(), route).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(width);
    }
  });
}

test('keyboard navigation, active route and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  const menu = page.getByRole('button', { name: 'Open menu' });
  await menu.focus();
  await page.keyboard.press('Enter');
  const about = page.getByRole('link', { name: 'About', exact: true });
  await expect(about).toBeVisible();
  await about.focus();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/about\/$/);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await expect(about).toHaveAttribute('aria-current', 'page');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
});

test('all public routes pass link, privacy, console and accessibility checks', async ({ page, request }) => {
  const errors: string[] = [];
  const checked = new Set<string>();
  page.on('response', (response) => { if (response.status() >= 400) errors.push(response.url()); });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  for (const route of routes) {
    await page.goto(route);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), route).toEqual([]);
    await expect(page.locator('body')).not.toContainText(/(?:[A-Z]:\\|FYERS_ACCESS_TOKEN|OPENROUTER_API_KEY|firebase_options\.dart)/);
    const links = await page.locator('a[href], img[src], iframe[src]').evaluateAll((elements) => elements.map((element) => element.getAttribute('href') ?? element.getAttribute('src') ?? ''));
    for (const link of links) {
      if (!link.startsWith('/') || checked.has(link)) continue;
      checked.add(link);
      expect((await request.get(link)).ok(), link).toBeTruthy();
    }
  }
  expect(errors).toEqual([]);
});

test('contact copy and resume behaviors', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/contact/');
  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.getByRole('status')).toHaveText('Email copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('magesh4214@gmail.com');
  await expect(page.getByRole('link', { name: 'magesh4214@gmail.com' })).toHaveAttribute('href', 'mailto:magesh4214@gmail.com');
  await page.goto('/resume/');
  if (process.env.PLAYWRIGHT_LOCAL_PREVIEW === 'true') {
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('link', { name: 'Download resume' }).click()]);
    expect(download.suggestedFilename()).toBe('TN_Magesh_ATS_Resume.pdf');
    await expect(page.getByRole('status')).toHaveText('Resume download requested.');
  } else {
    await expect(page.getByText('The public PDF is currently unavailable.')).toBeVisible();
  }
  await page.goto('/');
  const githubProfile = process.env.PORTFOLIO_GITHUB || 'https://github.com/LamperInVoid';
  const hrefs = await page.getByRole('link', { name: 'GitHub', exact: true }).evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(hrefs).toContain(githubProfile);
  expect(hrefs.some((href) => href?.endsWith('/smc-signal-engine'))).toBe(false);
  if (!process.env.PORTFOLIO_LINKEDIN) await expect(page.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveCount(0);
});

test('unknown pages return the custom 404', async ({ page }) => {
  expect((await page.goto('/missing-route/'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found.' })).toBeVisible();
});

test('metadata follows deployment configuration', async ({ page, request }) => {
  await page.goto('/');
  const robots = await (await request.get('/robots.txt')).text();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const domain = process.env.PLAYWRIGHT_LOCAL_PREVIEW === 'true' ? undefined : process.env.PORTFOLIO_URL;
  if (domain) {
    const origin = new URL(domain);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL('/', origin).href);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', new URL('/social/home.png', origin).href);
    for (const route of routes) expect(sitemap).toContain('<loc>' + new URL(route, origin).href + '</loc>');
    expect(robots).toContain('Allow: /');
  } else {
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    expect(robots).toContain('Disallow: /');
    expect(sitemap).not.toContain('<loc>');
  }
});

test('LeetCode dashboard keeps its empty state honest and renders snapshot activity when configured', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/leetcode/');
  await expect(page.getByRole('heading', { name: 'Problem Solving.' })).toBeVisible();
  const username = process.env.LEETCODE_USERNAME ?? 'invoid4214';
  await expect(page.getByRole('link', { name: '@' + username })).toHaveAttribute('href', 'https://leetcode.com/u/' + username + '/');
  const snapshot = process.env.LEETCODE_SNAPSHOT_JSON;
  if (snapshot) {
    await expect(page.getByText('Manual snapshot', { exact: false })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Scrollable submission calendar' })).toBeVisible();
    const activityDay = page.locator('.lc-day[data-intensity]').first();
    await activityDay.focus();
    await expect(activityDay.getByRole('tooltip')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Milestones' })).toBeVisible();
    await page.getByRole('switch', { name: 'Dark mode' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
    await page.getByRole('switch', { name: 'Dark mode' }).click();
  } else {
    await expect(page.getByText('LeetCode statistics are currently unavailable.')).toBeVisible();
    await expect(page.locator('.lc-total')).toHaveCount(0);
  }
  await page.mouse.move(0, 100);
  await page.locator(':focus').evaluateAll((nodes) => nodes.forEach((node) => (node as HTMLElement).blur()));
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 950 });
    await page.screenshot({ path: testInfo.outputPath(`leetcode-${width}.png`), fullPage: true, animations: 'disabled' });
  }
});
