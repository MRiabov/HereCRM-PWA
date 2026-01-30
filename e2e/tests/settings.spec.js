import { test, expect } from "@playwright/test";

test.describe("Settings & Configuration", () => {
  test.beforeEach(async ({ page }) => {
    // Need to mock initial settings fetch for every page that uses SettingsContext
    await page.route("**/api/v1/pwa/settings/workflow", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          workflow_invoicing: "MANUAL",
          workflow_quoting: "MANUAL",
          quickbooks_connected: false,
          stripe_connected: false,
          seat_count: 1,
        }),
      });
    });
    await page.route("**/api/v1/pwa/business/info", async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ name: "Test Biz" }),
      });
    });
    await page.route("**/api/v1/pwa/business/employees", async (route) => {
      await route.fulfill({ status: 200, body: JSON.stringify([]) });
    });
    await page.route("**/api/v1/pwa/user/integrations", async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ quickbooks_connected: false }),
      });
    });

    await page.goto("/settings");
    await expect(page).not.toHaveURL(/.*sign-in/);
  });

  test("Main Settings Navigation", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Settings", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText("Login & Security", { exact: true }).first(),
    ).toBeVisible();
  });

  test("Workflow Settings - Feature Toggles", async ({ page }) => {
    await page.goto("/settings/workflow");
    await expect(
      page.getByText("Workflow Settings", { exact: false }),
    ).toBeVisible();

    // Verify initial state from mock (MANUAL -> manual)
    // Manual button should have a visual indicator of being selected
    // In our UI, selected button has bg-primary/5 and border-primary
    const manualBtn = page.getByRole("button", { name: /manual/i }).first();
    await expect(manualBtn).toHaveClass(/border-primary/);

    // Click 'Never' and save
    const neverBtn = page.getByRole("button", { name: /never/i }).first();
    await neverBtn.click();
    await expect(neverBtn).toHaveClass(/border-primary/);

    const saveBtn = page.getByRole("button", { name: /Save Preferences/i });
    await saveBtn.click();
    await expect(page.getByText(/Settings saved successfully/i)).toBeVisible();
  });

  test("Employee Management - List & Invite", async ({ page }) => {
    // Mock Employees for this specific test
    await page.route("**/api/v1/pwa/business/employees", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 1,
            name: "John Staff",
            first_name: "John",
            last_name: "Staff",
            role: "TECHNICIAN",
            email: "john@herecrm.com",
          },
        ]),
      });
    });

    await page.goto("/settings/employees");
    await expect(page.getByText("John Staff", { exact: false })).toBeVisible();
  });

  test("QuickBooks Integration Status", async ({ page }) => {
    await page.goto("/settings/quickbooks");
    await expect(
      page.getByRole("button", { name: "Connect", exact: true }),
    ).toBeVisible();
  });
});
