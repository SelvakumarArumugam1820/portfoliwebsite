/* global process */
import { defineConfig, devices } from '@playwright/test';

// Runs against the production build (vite preview) using the locally installed Chrome,
// so no Playwright browser download is required.
const chrome = { browserName: 'chromium', channel: 'chrome' };

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  // Viewports requested for the QA pass (Chromium engine; touch/mobile emulation below 1024px).
  projects: [
    { name: 'desktop-1920', use: { ...chrome, viewport: { width: 1920, height: 1080 } } },
    { name: 'desktop-1440', use: { ...chrome, viewport: { width: 1440, height: 900 } } },
    { name: 'laptop-1366', use: { ...chrome, viewport: { width: 1366, height: 768 } } },
    { name: 'tablet-1024', use: { ...chrome, viewport: { width: 1024, height: 1366 }, hasTouch: true } },
    { name: 'tablet-768', use: { ...chrome, viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true } },
    { name: 'mobile-430', use: { ...devices['iPhone 14 Pro Max'], ...chrome } },
    { name: 'mobile-390', use: { ...devices['iPhone 13'], ...chrome } },
    { name: 'mobile-360', use: { ...devices['Galaxy S8'], ...chrome } },
  ],
});
