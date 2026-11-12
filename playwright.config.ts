import { defineConfig } from '@playwright/test';

// E2E tests run against the built site (`npm run build` first).
export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:4321' },
  webServer: { command: 'npx astro preview --port 4321', url: 'http://localhost:4321', reuseExistingServer: true },
});
