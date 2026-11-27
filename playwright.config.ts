import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/browser',
  use: {
    baseURL: 'http://127.0.0.1:3147',
    channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
  },
  webServer: { command: 'npm start', url: 'http://127.0.0.1:3147/', reuseExistingServer: !process.env.CI },
});
