import { defineConfig, devices } from '@playwright/test';
import astroConfig from './astro.config.mjs';

const baseURL = `http://127.0.0.1:4321${astroConfig.base}`;
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: 'list',
use: {
  baseURL,
  trace: 'retain-on-failure',
  screenshot: 'only-on-failure',
  video: 'off',
  launchOptions: process.env.PW_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PW_CHROMIUM_EXECUTABLE }
    : {},
},
  webServer: {
    command: 'node scripts/serve-dist.mjs',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 } } },
    { name: 'mobile', use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 800 }, isMobile: false, hasTouch: true } },
  ],
});
