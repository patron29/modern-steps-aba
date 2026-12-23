import { defineConfig } from '@playwright/test';

// Phone-width layout checks on the built site. Run after `npm run build`:
//   npx playwright install chromium   (once)
//   npm run test:phone
// They serve dist/ with `vite preview`, so they test the same prerendered
// pages that Vercel ships.
const phone = (width, height) => ({
  browserName: 'chromium',
  viewport: { width, height },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
});

export default defineConfig({
  testDir: 'e2e',
  testMatch: '*.e2e.js',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4173' },
  projects: [
    { name: 'small Android (360px)', use: phone(360, 780) },
    { name: 'iPhone (390px)', use: phone(390, 844) },
  ],
  webServer: {
    command: 'npx vite preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
