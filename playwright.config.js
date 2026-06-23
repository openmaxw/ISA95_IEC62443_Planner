import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    browserName: 'chromium',
    headless: true,
    launchOptions: {
      args: ['--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    },
  },
});
