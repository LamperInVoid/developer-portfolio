import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('theme persists through reload, navigation and browser history', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  const toggle = page.getByRole('switch', { name: 'Dark mode' });
  await expect(toggle).not.toBeChecked();
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(toggle).toBeChecked();
  await expect(toggle).toBeFocused();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme-transition', '');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', '#0a0a0a');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL(/projects\/$/);
  await page.goBack();
  await page.goForward();
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  expect(errors).toEqual([]);
});

test('mobile keyboard and reduced motion switch immediately', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => {
    document.startViewTransition = () => { throw new Error('Unexpected view transition'); };
  });
  const toggle = page.getByRole('switch');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toBeChecked();
  await expect(toggle).toBeFocused();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme-transition', '');
  expect(await page.evaluate(() => localStorage.getItem('portfolio-theme'))).toBe('dark');
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
});

test('unsupported API falls back with a playing video and preserves scroll', async ({ page }) => {
  await page.goto('/projects/spotlight-windows/');
  await page.evaluate(() => Object.defineProperty(document, 'startViewTransition', { value: undefined }));
  await page.getByRole('button', { name: 'Play demonstration' }).click();
  const video = page.locator('.showcase-screen video');
  await expect.poll(() => video.evaluate(node => !(node as HTMLVideoElement).paused)).toBe(true);
  await page.evaluate(() => window.scrollTo({ top: 200, behavior: 'instant' }));
  await page.getByRole('switch').evaluate((node) => (node as HTMLElement).focus({ preventScroll: true }));
  const before = await page.evaluate(() => scrollY);
  await page.keyboard.press('Space');
  await expect(page.getByRole('switch')).toBeChecked();
  expect(Math.abs(await page.evaluate(() => scrollY) - before)).toBeLessThan(2);
  await expect(video).toHaveCSS('filter', 'none');
  await expect.poll(() => video.evaluate(node => !(node as HTMLVideoElement).paused)).toBe(true);
});

test('dark theme fits all six widths and passes axe across public routes', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'dark'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/projects/', '/projects/spotlight-windows/']) {
      await page.goto(route);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await expect(page.getByRole('switch')).toBeVisible();
    }
  }
  for (const route of ['/', '/about/', '/experience/', '/contact/', '/resume/', '/projects/', '/projects/spotlight-windows/', '/projects/smc-signal-engine/', '/projects/daily-quotes-ai/', '/projects/opening-range-scanner/', '/projects/nvidia-quantitative-agent/', '/missing-theme-route/']) {
    await page.goto(route);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), route).toEqual([]);
  }
});
