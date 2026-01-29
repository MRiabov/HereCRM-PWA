import { defineConfig, devices } from '@playwright/test';
import { clerkSetup } from '@clerk/testing/playwright';
import dotenv from 'dotenv';
import { execSync } from 'child_process';

// Load testing environment variables
dotenv.config({ path: '.env.testing', quiet: true });

/**
 * Simplified port selection to avoid shell escaping hell in JS.
 * Use environment variables or reasonable defaults.
 */
const BACKEND_PORT = process.env.BACKEND_PORT || '8000';
const FRONTEND_PORT = process.env.FRONTEND_PORT || '4173';

// Set these back to env so vite.config.js (via subprocess) can pick them up if needed
process.env.BACKEND_PORT = BACKEND_PORT;
process.env.FRONTEND_PORT = FRONTEND_PORT;

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  globalSetup: './e2e/global-setup.js',
  testDir: './e2e/tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html', { open: 'never' }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: `http://127.0.0.1:${FRONTEND_PORT}`,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: 'on',
    extraHTTPHeaders: {
      'X-Test-Database': `worker_${process.env.TEST_WORKER_INDEX || 0}`
    },
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
    },
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.clerk/user.json',
      },
      dependencies: ['setup'],
    },
  ],

  /* Run your local dev server before starting the tests */
  webServer: [
    {
      command: `npm run build && npm run preview -- --port ${FRONTEND_PORT}`,
      url: `http://127.0.0.1:${FRONTEND_PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000,
    },
    {
      command: `cd ../HereCRM && GEOAPIFY_KEY=MOCK_GEOAPIFY_KEY MOCK_LLM_MODE=true MOCK_AUTH_MODE=true DEV_MODE=true DATABASE_URL=sqlite+aiosqlite:///:memory: uv run uvicorn src.main:app --host 127.0.0.1 --port ${BACKEND_PORT}`,
      url: `http://127.0.0.1:${BACKEND_PORT}/health`,
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000,
    }
  ],
});