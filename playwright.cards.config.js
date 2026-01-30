import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import { execSync } from "child_process";

// Load testing environment variables
dotenv.config({ path: ".env.testing", quiet: true });

// Function to find a free port synchronously
function getFreePort() {
  try {
    return execSync(
      "python3 -c \"import socket; s=socket.socket(); s.bind(('', 0)); print(s.getsockname()[1]); s.close()\"",
    )
      .toString()
      .trim();
  } catch (e) {
    return Math.floor(Math.random() * (65535 - 10000) + 10000).toString();
  }
}

const FRONTEND_PORT = process.env.FRONTEND_PORT || getFreePort();
process.env.FRONTEND_PORT = FRONTEND_PORT;

process.env.VITE_E2E_TEST_MODE = "true";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./e2e/tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [["html", { open: "never" }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: `http://127.0.0.1:${FRONTEND_PORT}`,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.clerk/user.json",
      },
      // dependencies: ['setup'], // Removed dependency
    },
  ],

  /* Run your local dev server before starting the tests */
  webServer: [
    {
      command: `npm run preview -- --port ${FRONTEND_PORT}`,
      url: `http://127.0.0.1:${FRONTEND_PORT}`,
      reuseExistingServer: true,
    },
  ],
});
