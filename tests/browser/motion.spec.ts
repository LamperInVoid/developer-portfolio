import { expect, test } from '@playwright/test';

test('scroll reveals, counting, progress and marquee controls', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const work = page.getByRole('heading', { name: 'Selected work.' });
  await work.scrollIntoViewIfNeeded();
  await expect(work.locator('xpath=../..')).toHaveClass(/motion-entered/);
  await expect(page.locator('.reading-progress')).not.toHaveCSS('transform', 'matrix(0, 0, 0, 1, 0, 0)');
  await expect(page.locator('[data-count-display]').nth(2)).toHaveText('87.6%');
  const pause = page.getByRole('checkbox', { name: 'Pause technology strip' });
  await pause.check();
  await expect(page.locator('.marquee-track')).toHaveCSS('animation-play-state', 'paused');
});

test('reduced motion leaves content and metrics in place', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.opening-mark')).toBeHidden();
  await expect(page.locator('.hero .mask-line > span').first()).toHaveCSS('animation-name', 'none');
  await expect(page.locator('[data-count-display]').nth(2)).toHaveText('87.6%');
  await expect(page.getByRole('checkbox', { name: 'Pause technology strip' })).toBeHidden();
});

test('project navigation and browser back keep the expected route', async ({ page }) => {
  await page.goto('/projects/');
  await page.getByRole('link', { name: 'Read case study for SMC Intelligent Signal Engine' }).click();
  await expect(page).toHaveURL(/smc-signal-engine\/$/);
  await page.getByRole('link', { name: 'Causal architecture' }).click();
  await expect(page).toHaveURL(/#architecture$/);
  await page.goBack();
  await expect(page).toHaveURL(/smc-signal-engine\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/projects\/$/);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test('renders hero, statistics and native navigation', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /T N Magesh/ })).toBeVisible();
    await expect(page.locator('[data-count-display]').nth(2)).toHaveText('87.6%');
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' }).click();
    await expect(page.getByRole('heading', { name: 'Selected work.' })).toBeVisible();
  });
});
