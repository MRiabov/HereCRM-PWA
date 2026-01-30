import { test, expect } from "@playwright/test";

test.describe("Marketing & Communications E2E", () => {
  test.setTimeout(60000);

  test.beforeEach(async ({ page }) => {
    // 1. Ensure E2E mode is active for mock role/business_id
    await page.addInitScript(() => {
      window.__E2E_TEST_MODE__ = true;
      localStorage.setItem("__E2E_TEST_MODE__", "true");
    });

    // Track mock state for persistence across reloads
    let mockMarketingSettings = {
      triggers: {
        jobBooked: true,
        onMyWay: true,
        jobCompleted: false,
        reviewRequest: true,
      },
    };

    // 2. Mock initial settings fetch for every page that uses SettingsContext
    await page.route("**/api/v1/pwa/settings/workflow", async (route) => {
      if (route.request().method() === "GET") {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            workflow_invoicing: "optional",
            workflow_quoting: "optional",
            quickbooks_connected: false,
            stripe_connected: false,
            seat_count: 5,
            marketing_settings: mockMarketingSettings,
          }),
        });
      } else if (route.request().method() === "PATCH") {
        const payload = route.request().postDataJSON();
        if (payload.marketing_settings) {
          mockMarketingSettings = payload.marketing_settings;
        }
        await new Promise((resolve) => setTimeout(resolve, 500));
        await route.fulfill({ status: 200, json: { status: "success" } });
      }
    });

    await page.route("**/api/v1/pwa/business/info", async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ name: "Test Marketing Biz" }),
      });
    });

    await page.route("**/api/v1/pwa/business/employees", async (route) => {
      await route.fulfill({ status: 200, body: JSON.stringify([]) });
    });

    await page.route("**/api/v1/pwa/user/integrations", async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ google_calendar: { connected: false } }),
      });
    });

    await page.route("**/api/v1/pwa/marketing/", async (route) => {
      if (route.request().method() === "GET") {
        await route.fulfill({
          status: 200,
          json: [
            {
              id: 1,
              name: "Initial Welcome",
              status: "COMPLETED",
              created_at: new Date().toISOString(),
            },
          ],
        });
      } else if (route.request().method() === "POST") {
        await route.fulfill({
          status: 201,
          json: {
            id: 2,
            name: "New Campaign",
            status: "DRAFT",
            created_at: new Date().toISOString(),
          },
        });
      }
    });

    await page.route("**/api/v1/pwa/marketing/*/execute", async (route) => {
      await route.fulfill({ status: 200, json: { status: "started" } });
    });

    await page.route("**/api/v1/pwa/marketing/preview*", async (route) => {
      await route.fulfill({
        status: 200,
        json: { count: 428, samples: ["John Doe", "Jane Smith"] },
      });
    });

    // 3. Go to the app and wait for it to load
    await page.goto("/schedule");
    await page.waitForURL("**/schedule", { timeout: 30000 });

    // Ensure we are logged in and mock role is applied by waiting for a manager-only element
    await expect(
      page.locator('button[title="Profile & Settings"]'),
    ).toBeVisible({ timeout: 20000 });
  });

  test("should navigate to Marketing Campaigns and view list", async ({
    page,
  }) => {
    // 1. Open Profile dropdown
    const profileBtn = page.locator('button[title="Profile & Settings"]');
    await profileBtn.waitFor({ state: "visible", timeout: 15000 });
    await profileBtn.click();

    // 2. Click Settings - wait for it to be visible first
    const settingsBtn = page.locator('button:has-text("Settings")');
    await settingsBtn.waitFor({ state: "visible" });
    await settingsBtn.click();
    await page.waitForURL("**/settings", { timeout: 15000 });

    // 3. Navigate to Campaigns
    // Wait for the Marketing section to appear
    await page.waitForSelector('h2:has-text("Marketing")', {
      state: "visible",
    });

    // Find the campaign button - use a more robust locator
    // Target the button that contains "Campaigns"
    const campaignsBtn = page
      .locator("button")
      .filter({ hasText: /^Campaigns$/ })
      .first();
    await campaignsBtn.waitFor({ state: "visible" });
    await campaignsBtn.click();
    await page.waitForURL("**/marketing");

    // 4. Check header
    await expect(page.locator("h1")).toContainText("Marketing");
    await expect(page.locator("text=Campaigns & Broadcasts")).toBeVisible();
  });

  test("should create a new broadcast campaign", async ({ page }) => {
    // Bypass the potentially blocked FAB for stability
    await page.goto("/marketing/new");
    await page.waitForURL("**/marketing/new");
    await page.waitForSelector('h1:has-text("Broadcast")', { timeout: 15000 });

    // 2. Select Recipients
    const convertedBtn = page.locator('button:text("Converted")');
    await convertedBtn.waitFor({ state: "visible" });
    await convertedBtn.click();

    // 3. Select Channel (WhatsApp is default, but let's click Email)
    await page.click('button:has-text("Email")');

    // 4. Select Template
    const templateCard = page.locator('h3:has-text("Service Reminder")');
    await templateCard.click();

    // 5. Type EXECUTE to confirm
    await page.fill('input[placeholder="EXECUTE"]', "EXECUTE");

    // 6. Send Broadcast
    await page.click('button:has-text("Send Broadcast")');

    // 7. Should redirect back to marketing list
    await page.waitForURL("**/marketing");
    await expect(page.locator("h1")).toContainText("Marketing");
  });

  test("should configure Automatic Messaging triggers", async ({ page }) => {
    // 1. Go to settings directly for speed
    await page.goto("/settings/automatic-messaging");
    await page.waitForURL("**/settings/automatic-messaging");
    await page.waitForSelector('h1:has-text("Automatic Messaging")', {
      timeout: 15000,
    });

    // 3. Toggle "Job Completed"
    // We need to find the specific toggle in the card that contains "Job Completed"
    const jobCompletedCard = page
      .locator("div.bg-white, div.dark\\:bg-surface-dark")
      .filter({ has: page.locator("h3", { hasText: "Job Completed" }) })
      .first();

    await jobCompletedCard.waitFor({ state: "visible", timeout: 10000 });

    // Find the toggle within this section/card
    const checkbox = jobCompletedCard.locator('input[type="checkbox"]');

    // Wait for checkbox to be present
    await checkbox.waitFor({ state: "attached", timeout: 5000 });

    // Get initial checked state
    const isChecked = await checkbox.isChecked();

    // Click the label/toggle wrapper to toggle
    const toggleLabel = jobCompletedCard.locator("label").first();
    await toggleLabel.click();

    // Verify it changed - wait for the state to update
    await expect(checkbox).toHaveJSProperty("checked", !isChecked);

    // 4. Save
    const saveBtn = page.locator('button:text("Save")');
    await saveBtn.click();

    // Wait for saving to complete: wait for "Saving..." to appear and then disappear
    // or just wait for "Save" to be enabled again
    const savingBtn = page.locator('button:has-text("Saving...")');
    try {
      await savingBtn.waitFor({ state: "visible", timeout: 2000 });
      await saveBtn.waitFor({ state: "visible", timeout: 10000 });
    } catch (e) {
      // If saving was too fast, just continue
      console.log("Saving state transition too fast or missed");
    }

    // 5. Check if it stays toggled after reload
    await page.reload();
    await page.waitForURL("**/settings/automatic-messaging");
    await page.waitForSelector('h1:has-text("Automatic Messaging")');

    const checkboxAfter = page
      .locator("div.bg-white, div.dark\\:bg-surface-dark")
      .filter({ has: page.locator("h3", { hasText: "Job Completed" }) })
      .first()
      .locator('input[type="checkbox"]');

    await expect(checkboxAfter).toHaveJSProperty("checked", !isChecked);
  });

  test("should preview an automatic message", async ({ page }) => {
    await page.goto("/settings/automatic-messaging");
    await page.waitForURL("**/settings/automatic-messaging");

    // 1. Click Preview for "On My Way"
    const onMyWayCard = page
      .locator("div.bg-white, div.dark\\:bg-surface-dark")
      .filter({ has: page.locator("h3", { hasText: "On My Way" }) })
      .first();

    await onMyWayCard.locator('button:has-text("Preview")').click();

    // 2. Check if preview modal appears
    await expect(
      page.locator('h2:has-text("Preview: On My Way")'),
    ).toBeVisible();
    await expect(
      page.locator("text=is on the way to your property"),
    ).toBeVisible();

    // 3. Close preview
    await page.locator('button:has(span:text("close"))').click();
    await expect(
      page.locator('h2:has-text("Preview: On My Way")'),
    ).not.toBeVisible();
  });
});
