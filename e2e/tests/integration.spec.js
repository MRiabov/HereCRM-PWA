import { test, expect } from '@playwright/test';
import { clerk } from '@clerk/testing/playwright';

test.describe('Integration Test', () => {
  test('should sign in and load dashboard', async ({ page }) => {
    // 1. Go to home page (will redirect to /sign-in)
    await page.goto('/');
    await page.waitForURL(/.*sign-in/);

    // 2. Sign in using Clerk Testing helper
    // Note: This requires CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY to be set
    // and the user must be a valid test user in Clerk Dashboard.
    await clerk.signIn({
      page,
      signInParams: {
        strategy: 'email_code',
        identifier: 'test+clerk_test@example.com',
      },
    });

    // 3. Verify we are on the dashboard or similar page
    // Adjust selector based on actual App UI
    await expect(page).toHaveURL(/.*dashboard/);
    
    // 4. Check if we see some data from backend
    // For example, a "Recent Jobs" header or similar
    await expect(page.locator('h1')).toContainText('Dashboard');
  });
});
