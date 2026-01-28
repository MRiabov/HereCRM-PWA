import { test, expect } from '@playwright/test';

test.describe('Marketing & Communications E2E', () => {
  test.beforeEach(async ({ page }) => {
    // Go to the app and wait for it to load
    await page.goto('/schedule');
    await page.waitForURL('**/schedule');
  });

  test('should navigate to Marketing Campaigns and view list', async ({ page }) => {
    // 1. Open Profile dropdown
    await page.click('button[title="Profile & Settings"]');
    
    // 2. Click Settings
    await page.click('text=Settings');
    await page.waitForURL('**/settings');

    // 3. Navigate to Campaigns
    // Sections: Profile, Operations, Accounting, Marketing, Integrations, Billing
    // We want the Marketing -> Campaigns
    await page.click('text=Campaigns');
    await page.waitForURL('**/marketing');

    // 4. Check header
    await expect(page.locator('h1')).toContainText('Marketing');
    await expect(page.locator('text=Campaigns & Broadcasts')).toBeVisible();
  });

  test('should create a new broadcast campaign', async ({ page }) => {
    await page.goto('/marketing');
    
    // 1. Click Add button (FAB)
    // The FAB is a button with span material-symbols-outlined text "add"
    await page.click('button:has(span:text("add"))');
    await page.waitForURL('**/marketing/new');

    // 2. Select Recipients
    await page.click('button:text("Converted")');
    
    // 3. Select Channel (WhatsApp is default, but let's click Email)
    await page.click('text=Email');

    // 4. Select Template
    await page.click('text=Service Reminder');

    // 5. Type EXECUTE to confirm
    await page.fill('input[placeholder="EXECUTE"]', 'EXECUTE');

    // 6. Send Broadcast
    await page.click('button:has-text("Send Broadcast")');

    // 7. Should redirect back to marketing list
    await page.waitForURL('**/marketing');
    await expect(page.locator('h1')).toContainText('Marketing');
  });

  test('should configure Automatic Messaging triggers', async ({ page }) => {
    // 1. Go to settings directly for speed
    await page.goto('/settings');
    
    // 2. Click Automatic Messaging
    await page.click('text=Automatic Messaging');
    await page.waitForURL('**/settings/automatic-messaging');

    // 3. Toggle "Job Completed" (which is false by default in the mock code)
    // Wait, let's check the toggle state
    const jobCompletedRow = page.locator('div:has-text("Job Completed")');
    const toggle = jobCompletedRow.locator('input[type="checkbox"]');
    
    // Click the label/div to toggle
    await jobCompletedRow.locator('label').click();
    
    // 4. Click Save
    await page.click('button:text("Save")');
    
    // 5. Check if it stays checked after reload
    await page.reload();
    await page.waitForURL('**/settings/automatic-messaging');
    await expect(page.locator('div:has-text("Job Completed")').locator('input[type="checkbox"]')).toBeChecked();
  });

  test('should preview an automatic message', async ({ page }) => {
    await page.goto('/settings/automatic-messaging');

    // 1. Click Preview for "On My Way"
    const onMyWayRow = page.locator('div:has-text("On My Way")');
    await onMyWayRow.locator('button:text("Preview")').click();

    // 2. Check if preview modal appears
    await expect(page.locator('text=Preview: On My Way')).toBeVisible();
    await expect(page.locator('text=is on the way to your property')).toBeVisible();

    // 3. Close preview
    await page.click('button:has(span:text("close"))');
    await expect(page.locator('text=Preview: On My Way')).not.toBeVisible();
  });
});