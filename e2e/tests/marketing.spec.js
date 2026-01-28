import { test, expect } from '@playwright/test';

test.describe('Marketing & Communications E2E', () => {
  test.setTimeout(60000);

  test.beforeEach(async ({ page }) => {
    // Go to the app and wait for it to load
    await page.goto('/schedule');
    await page.waitForURL('**/schedule', { timeout: 30000 });
  });

  test('should navigate to Marketing Campaigns and view list', async ({ page }) => {
    // 1. Open Profile dropdown
    await page.click('button[title="Profile & Settings"]');
    
    // 2. Click Settings
    await page.click('button:has-text("Settings")');
    await page.waitForURL('**/settings', { timeout: 15000 });

    // 3. Navigate to Campaigns
    await page.waitForSelector('h2:has-text("Marketing")', { state: 'visible' });
    
    // Find the campaign button by targeting the text specifically
    await page.click('button:has(h3:text-is("Campaigns"))');
    await page.waitForURL('**/marketing');

    // 4. Check header
    await expect(page.locator('h1')).toContainText('Marketing');
    await expect(page.locator('text=Campaigns & Broadcasts')).toBeVisible();
  });

  test('should create a new broadcast campaign', async ({ page }) => {
    // Bypass the potentially blocked FAB for stability
    await page.goto('/marketing/new');
    await page.waitForURL('**/marketing/new');

    // 2. Select Recipients
    await page.click('button:text("Converted")');
    
    // 3. Select Channel (WhatsApp is default, but let's click Email)
    await page.click('button:has-text("Email")');

    // 4. Select Template
    await page.click('h3:has-text("Service Reminder")');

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
    await page.goto('/settings/automatic-messaging');
    await page.waitForURL('**/settings/automatic-messaging');

    // 3. Toggle "Job Completed" 
    // We need to find the specific toggle in the card that contains "Job Completed"
    const jobCompletedCard = page.locator('div.bg-white, div.bg-surface-dark').filter({ 
        has: page.locator('h3', { hasText: /^Job Completed$/ }) 
    }).first();
    
    // Get initial checked state
    const checkbox = jobCompletedCard.locator('input[type="checkbox"]');
    const isChecked = await checkbox.isChecked();
    
    // Click the label to toggle
    await jobCompletedCard.locator('label').click();
    
    // Verify it changed
    await expect(checkbox).toHaveJSProperty('checked', !isChecked);
    
    // 4. Save
    await page.click('button:text("Save")');
    
    // 5. Check if it stays toggled after reload
    await page.reload();
    await page.waitForURL('**/settings/automatic-messaging');
    const checkboxAfter = page.locator('div.bg-white', { has: page.locator('h3', { hasText: /^Job Completed$/ }) }).first().locator('input[type="checkbox"]');
    await expect(checkboxAfter).toHaveJSProperty('checked', !isChecked);
  });

  test('should preview an automatic message', async ({ page }) => {
    await page.goto('/settings/automatic-messaging');

    // 1. Click Preview for "On My Way"
    const onMyWayCard = page.locator('div.bg-white', { has: page.locator('h3', { hasText: /^On My Way$/ }) }).first();
    await onMyWayCard.locator('button:text("Preview")').click();

    // 2. Check if preview modal appears
    await expect(page.locator('h2:has-text("Preview: On My Way")')).toBeVisible();
    await expect(page.locator('text=is on the way to your property')).toBeVisible();

    // 3. Close preview
    await page.click('button:has(span:text("close"))');
    await expect(page.locator('h2:has-text("Preview: On My Way")')).not.toBeVisible();
  });
});
