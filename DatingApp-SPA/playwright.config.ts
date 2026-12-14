import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e-spec.ts',
  use: {
    baseURL: 'http://127.0.0.1:4200',
    launchOptions: { executablePath: process.env.CHROME_BIN }
  },
  webServer: {
    command: 'npm start',
    url: 'http://127.0.0.1:4200'
  }
});
