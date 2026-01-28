import { test, expect } from '@playwright/test';
import { clerk, setupClerkTestingToken } from '@clerk/testing/playwright';

test.describe('Integration Test', () => {
  test('should sign in and load dashboard', async ({ page }) => {
    test.setTimeout(60000); 
    // 1. Go to home page (will redirect to /sign-in)
    await page.goto('/');
    await page.waitForURL(/.*sign-in/);

    // 2. Sign in using Clerk Testing helper
    await setupClerkTestingToken({ page });
    await clerk.signIn({
      page,
      signInParams: {
        strategy: 'password',
        identifier: 'debug+clerk_test@example.com',
        password: 'SecureTestPass123!@#',
      },
    });

    // 3. Verify we are on the dashboard or similar page
    // Adjust selector based on actual App UI
    // The app redirects to root / which is the dashboard
    // The app redirects to root / which is the dashboard
    // Use a regex that matches either root or dashboard or any non-signin page
    await page.waitForURL(/^((?!sign-in).)*$/);
    
    // 4. Check if we see some data from backend
    // For example, a "Recent Jobs" header or similar
    await expect(page.locator('h1')).toContainText('Dashboard');
  });
});
