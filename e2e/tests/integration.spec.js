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
    await expect(page.getByRole('heading', { name: 'Schedule', exact: true })).toBeVisible({ timeout: 15000 });
  });
});
