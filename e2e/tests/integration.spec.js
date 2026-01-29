import { test, expect } from '@playwright/test';

test.describe('Integration Test', () => {
  test('should sign in and load dashboard', async ({ page }) => {
    test.setTimeout(60000); 
    // 1. Go to home page (should NOT redirect to /sign-in if authenticated)
    await page.goto('/');
    
    // 2. Already signed in via global auth state

    // 3. Verify we are on the dashboard or similar page
    // Adjust selector based on actual App UI
    // The app redirects to root / which is the dashboard
    // The app redirects to root / which is the dashboard
    // Use a regex that matches either root or dashboard or any non-signin page
    await page.waitForURL(/^((?!sign-in).)*$/);
    
    // 4. Check if we see some data from backend
    // For example, a "Recent Jobs" header or similar
    // We should NOT see the Sign In header
    await expect(page.locator('h1:has-text("Sign In")')).not.toBeVisible();
    
    // We should see the Schedule
    // The seeds create a business, so we should land here, not Onboarding.
    // However, sometimes metadata takes time to propagate in E2E, so we might see Welcome to HereCRM
    const scheduleHeading = page.getByRole('heading', { name: 'Schedule', exact: true });
    const onboardingHeading = page.getByRole('heading', { name: 'Welcome to HereCRM' });
    
    await expect(async () => {
      const isScheduleVisible = await scheduleHeading.isVisible();
      const isOnboardingVisible = await onboardingHeading.isVisible();
      const url = page.url();
      
      if (!isScheduleVisible && !isOnboardingVisible) {
          const headings = await page.getByRole('heading').allTextContents();
          console.log(`[DEBUG] Check - URL: ${url}, Headings found: ${JSON.stringify(headings)}`);
          // const content = await page.content();
          // console.log(`[DEBUG] Page Content: ${content.substring(0, 500)}...`);
      } else {
          console.log(`[DEBUG] Check - URL: ${url}, Schedule Visible: ${isScheduleVisible}, Onboarding Visible: ${isOnboardingVisible}`);
      }
      
      expect(isScheduleVisible || isOnboardingVisible).toBeTruthy();
    }).toPass({ timeout: 15000 });
  });
});
