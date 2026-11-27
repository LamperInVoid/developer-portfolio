import { defineConfig } from '@playwright/test';

const local = process.env.PLAYWRIGHT_LOCAL_PREVIEW === 'true';
const url = local ? 'http://127.0.0.1:3247' : 'http://127.0.0.1:3147';

export default defineConfig({
  testDir: 'tests/browser',
  use: {
    baseURL: url,
    channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
  },
  webServer: { command: local ? 'node scripts/serve.mjs --local' : 'npm start', url: url + '/', reuseExistingServer: !process.env.CI },
});
