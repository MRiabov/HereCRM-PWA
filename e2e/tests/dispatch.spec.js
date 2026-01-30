import { test, expect } from "@playwright/test";

test.describe("Dispatch & Logistics", () => {
  test.beforeEach(async ({ page }) => {
    // Mock Team once for all tests
    await page.route("**/api/v1/pwa/business/employees", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          { id: 1, name: "Tech One", role: "TECHNICIAN" },
          { id: 2, name: "Tech Two", role: "TECHNICIAN" },
        ]),
      });
    });

    await page.goto("/");
    await page.evaluate(() => {
      window.__E2E_ROLE__ = "ADMIN";
      window.__E2E_BUSINESS_ID__ = "1";
    });
    await expect(page).not.toHaveURL(/.*sign-in/);
  });

  test("Team Dispatch Overview", async ({ page }) => {
    // Mock Unscheduled Jobs
    await page.route("**/api/v1/pwa/jobs/?unscheduled=true", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            jobs: [
              {
                id: 102,
                description: "Unassigned Job",
                status: "PENDING",
                employee: null,
              },
            ],
          },
        ]),
      });
    });
    // Mock Scheduled Jobs
    await page.route("**/api/v1/pwa/jobs/?date_from=*", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            jobs: [
              {
                id: 101,
                description: "Job 1",
                technician_id: 1,
                status: "PENDING",
                employee: { id: 1, name: "Tech One" },
              },
            ],
          },
        ]),
      });
    });

    await page.goto("/dispatch");

    await expect(
      page.getByText("Team Dispatch", { exact: false }),
    ).toBeVisible();
    await expect(page.getByText("Tech One")).toBeVisible();
  });

  test("Route Preview & Optimization", async ({ page }) => {
    // Mock Routes
    await page.route("**/api/v1/pwa/routing/?*", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          date: new Date().toISOString().split("T")[0],
          metrics: {
            total_distance: 5000,
            total_duration: 3600,
            jobs_assigned: 1,
            unassigned_count: 0,
          },
          routes: [
            {
              employee_id: 1,
              employee_name: "Tech One",
              steps: [
                {
                  job_id: 101,
                  job: {
                    id: 101,
                    description: "123 Test St",
                    status: "PENDING",
                    latitude: 53.3498,
                    longitude: -6.2603,
                    customer: { name: "Customer One" },
                  },
                  arrival_time: "2024-03-20T09:00:00Z",
                },
              ],
            },
          ],
          unassigned_jobs: [],
        }),
      });
    });

    await page.goto("/route-preview");

    await expect(
      page.getByText("Route Preview", { exact: false }),
    ).toBeVisible();
    await page.waitForSelector("text=Route Summary", { timeout: 10000 });
    await expect(
      page.getByText("Total Duration", { exact: false }),
    ).toBeVisible();
  });

  test("Technician Tracking Map", async ({ page }) => {
    // Mock Jobs for map
    await page.route("**/api/v1/pwa/jobs/**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            date: "2024-03-20",
            jobs: [
              {
                id: 101,
                description: "Job 1",
                latitude: 40.7128,
                longitude: -74.006,
                status: "PENDING",
              },
            ],
          },
        ]),
      });
    });

    await page.goto("/dispatch/map");

    // Wait for loading to complete
    await expect(page.getByText("Tracking team members...")).not.toBeVisible();

    // Check for error state first
    if (await page.getByText("Failed to fetch jobs").isVisible()) {
      throw new Error("Technician tracking screen showed error state");
    }

    const select = page.locator("select");
    await expect(select).toBeVisible();
    await expect(select).toContainText("Tech One");

    await expect(page.locator(".leaflet-container")).toBeAttached();
  });
});
