import { test, expect } from "@playwright/test";
import { setupClerkTestingToken } from "@clerk/testing/playwright";

test.describe("Integration Test", () => {
  test("should sign in and load schedule", async ({ page }) => {
    await setupClerkTestingToken({ page });
    page.on("console", (msg) =>
      console.log(`[BROWSER] ${msg.type()}: ${msg.text()}`),
    );
    test.setTimeout(60000);
    // 1. Go to home page (should redirect to /schedule or show onboarding)
    await page.goto("/");

    // 2. Already signed in via global auth state

    // 3. Verify we are not on the sign-in page
    await page.waitForURL(/^((?!sign-in).)*$/, { timeout: 30000 });

    // 4. Check if we see the app content
    // We should NOT see the Sign In header
    await expect(page.locator('h1:has-text("Sign In")')).not.toBeVisible({
      timeout: 10000,
    });

    // We should see either Schedule or Onboarding
    // Schedule screen has a Header with title="Schedule"
    const scheduleHeading = page.getByRole("heading", {
      name: "Schedule",
      exact: true,
    });
    const onboardingHeading = page.getByRole("heading", {
      name: "Welcome to HereCRM",
    });
    const loadingState = page.getByText("Loading screen...");

    await expect(async () => {
      const isScheduleVisible = await scheduleHeading.isVisible();
      const isOnboardingVisible = await onboardingHeading.isVisible();
      const isLoadingVisible = await loadingState.isVisible();
      const url = page.url();

      if (!isScheduleVisible && !isOnboardingVisible) {
        const headings = await page.getByRole("heading").allTextContents();
        const bodyText = await page.innerText("body");
        console.log(`[DEBUG] Current URL: ${url}`);
        console.log(`[DEBUG] Headings found: ${JSON.stringify(headings)}`);
        console.log(
          `[DEBUG] Body text (first 100 chars): ${bodyText.substring(0, 100)}`,
        );

        if (isLoadingVisible) {
          console.log("[DEBUG] App is still in loading state...");
        }
      }

      expect(isScheduleVisible || isOnboardingVisible).toBeTruthy();
    }).toPass({ timeout: 30000, intervals: [1000, 2000, 5000] });
  });
});
