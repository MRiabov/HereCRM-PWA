import { clerk, setupClerkTestingToken } from '@clerk/testing/playwright';
import { test as setup } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.clerk/user.json');

setup('authenticate', async ({ page }) => {
  // Use correct relative path or absolute path for imports? The file is in e2e/
  
  await setupClerkTestingToken({ page });
  
  await page.goto('/');
  await clerk.signIn({
    page,
    signInParams: {
      strategy: 'password',
      identifier: 'debug+clerk_test@example.com',
      password: 'SecureTestPass123!@#',
    },
  });

  // Wait for auth to complete (redirect to dashboard)
  await page.waitForURL(/\/$/);
  
  // Save storage state
  await page.context().storageState({ path: authFile });
});
