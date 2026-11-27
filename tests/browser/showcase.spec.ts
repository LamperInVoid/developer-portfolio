import { expect, test } from '@playwright/test';

test('card previews defer media and play only on intentional hover', async ({ page }) => {
  const requested: string[] = [];
  page.on('request', request => { if (request.url().endsWith('.mp4')) requested.push(request.url()); });
  await page.goto('/projects/');
  expect(requested).toHaveLength(0);
  const card = page.locator('.project-card').filter({ hasText: 'Spotlight Windows' });
  const screen = card.locator('.showcase-screen');
  await screen.hover();
  await expect.poll(() => screen.locator('video').evaluate(video => !(video as HTMLVideoElement).paused)).toBe(true);
  expect(requested.length).toBeGreaterThan(0);
  await page.locator('.mark').first().hover();
  await expect.poll(() => screen.locator('video').evaluate(video => (video as HTMLVideoElement).paused)).toBe(true);
});

test('reduced-motion mobile preview opens explicitly and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/projects/');
  const trigger = page.getByRole('button', { name: /Preview Daily Quotes AI/ });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: /Daily Quotes AI preview/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('video')).not.toHaveAttribute('src', /.+/);
  await dialog.getByRole('button', { name: 'Play demonstration' }).click();
  await expect(dialog.getByRole('button', { name: 'Pause demonstration' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Replay', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('case study chapters seek and playback pauses when offscreen', async ({ page }) => {
  await page.goto('/projects/smc-signal-engine/');
  const video = page.locator('.showcase-screen video');
  await page.getByRole('button', { name: 'Advance the replay' }).click();
  await expect.poll(() => video.evaluate(player => (player as HTMLVideoElement).currentTime)).toBeGreaterThanOrEqual(3);
  await page.getByRole('heading', { name: 'Repository information' }).scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate(player => (player as HTMLVideoElement).paused)).toBe(true);
});
