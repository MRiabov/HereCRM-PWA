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
    // Use a regex that matches either root or dashboard or any non-signin page
    await page.waitForURL(/^((?!sign-in).)*$/, { timeout: 30000 });
    
    // 4. Check if we see some data from backend
    // We should NOT see the Sign In header
    await expect(page.locator('h1:has-text("Sign In")')).not.toBeVisible({ timeout: 10000 });
    
    // We should see either Schedule or Onboarding
    const scheduleHeading = page.getByRole('heading', { name: 'Schedule', exact: true });
    const onboardingHeading = page.getByRole('heading', { name: 'Welcome to HereCRM' });
    const loadingState = page.getByText('Loading screen...');
    
    await expect(async () => {
      const isScheduleVisible = await scheduleHeading.isVisible();
      const isOnboardingVisible = await onboardingHeading.isVisible();
      const isLoadingVisible = await loadingState.isVisible();
      const url = page.url();
      
      if (!isScheduleVisible && !isOnboardingVisible) {
          const headings = await page.getByRole('heading').allTextContents();
          console.log(`[DEBUG] Current URL: ${url}`);
          console.log(`[DEBUG] Headings found: ${JSON.stringify(headings)}`);
          console.log(`[DEBUG] Loading state visible: ${isLoadingVisible}`);
          
          if (isLoadingVisible) {
              console.log("[DEBUG] App is still in loading state...");
          }
      } else {
          console.log(`[DEBUG] Check complete - URL: ${url}, Schedule Visible: ${isScheduleVisible}, Onboarding Visible: ${isOnboardingVisible}`);
      }
      
      expect(isScheduleVisible || isOnboardingVisible).toBeTruthy();
    }).toPass({ timeout: 30000, intervals: [1000, 2000, 5000] });
  });
});
