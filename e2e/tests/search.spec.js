import { test, expect } from "@playwright/test";

test.describe("Search Functionality", () => {
  test.beforeEach(async ({ page }) => {
    // Start at the home/schedule page. Auth state is pre-loaded.
    await page.goto("/");
    // Check we are on a valid screen (not redirected to sign-in)
    await expect(page).not.toHaveURL(/.*sign-in/);
  });

  test("Global Search Screen - Basic Search and Results", async ({ page }) => {
    // Mock API for customers
    await page.route(/\/customers\/\?.*search=John.*/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          { id: 1, name: "John Doe", pipeline_stage: "contacted" },
          { id: 2, name: "John Smith", pipeline_stage: "NOT_CONTACTED" },
        ]),
      });
    });

    // ... (rest of mocks)
    // Mock API for jobs
    await page.route(/\/jobs\/\?search=John/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            group_name: "Recent",
            jobs: [
              {
                id: 101,
                description: "John Boiler Repair",
                customer: { name: "John Doe" },
              },
            ],
          },
        ]),
      });
    });

    // Mock other categories to be empty
    await page.route(
      /\/requests\/\?search=John/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/invoices\/\?search=John/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/quotes\/\?search=John/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/addresses\/\?search=John/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/expenses\/\?search=John/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );

    await page.goto("/search");

    const searchInput = page.getByPlaceholder("Search...");
    await expect(searchInput).toBeVisible();

    await searchInput.fill("John");

    // Wait for the request
    await page.waitForResponse(
      (response) =>
        response.url().includes("customers") && response.url().includes("John"),
    );

    // Wait for display
    await expect(page.getByRole("heading", { name: "John Doe" })).toBeVisible();
    await expect(page.getByText("John Smith")).toBeVisible();
    await expect(page.getByText("John Boiler Repair")).toBeVisible();

    // Verify sub-titles - look specifically within the result items
    const resultList = page.locator("main");
    await expect(resultList.getByText("Customer", { exact: true })).toHaveCount(
      2,
    );
    // The subtitle for job is the customer name
    await expect(resultList.getByText("John Doe", { exact: true })).toHaveCount(
      2,
    ); // One as title, one as subtitle of job
  });

  test("Global Search Screen - Category Filtering", async ({ page }) => {
    // Mock API for customers
    await page.route(/\/customers\/\?search=Test/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([{ id: 1, name: "Test Customer" }]),
      });
    });

    // Mock API for jobs
    await page.route(/\/jobs\/\?search=Test/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            group_name: "Recent",
            jobs: [{ id: 101, description: "Test Job" }],
          },
        ]),
      });
    });

    await page.goto("/search");
    const searchInput = page.getByPlaceholder("Search...");
    await searchInput.fill("Test");

    // Initial "All" filter shows both
    await expect(page.getByText("Test Customer")).toBeVisible();
    await expect(page.getByText("Test Job")).toBeVisible();

    // Click "Customers" filter
    await page.getByRole("button", { name: "Customers", exact: true }).click();
    await expect(page.getByText("Test Customer")).toBeVisible();
    await expect(page.getByText("Test Job")).not.toBeVisible();

    // Click "Jobs" filter
    await page.getByRole("button", { name: "Jobs", exact: true }).click();
    await expect(page.getByText("Test Customer")).not.toBeVisible();
    await expect(page.getByText("Test Job")).toBeVisible();
  });

  test("New Invoice Screen - Inline Job Search", async ({ page }) => {
    // Mock API for listing jobs
    await page.route(/\/jobs\//, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            group_name: "Ready to Invoice",
            jobs: [
              {
                id: 1,
                title: "Fix Leak",
                customer: { name: "Bob Jones" },
                status: "Completed",
                date: "2024-01-20",
                total: 350.0,
                items: [{ description: "Labor", quantity: 1, unitPrice: 350 }],
              },
              {
                id: 2,
                title: "AC Service",
                customer: { name: "Alice Smith" },
                status: "Completed",
                date: "2024-01-22",
                total: 150.0,
                items: [{ description: "Labor", quantity: 1, unitPrice: 150 }],
              },
            ],
          },
        ]),
      });
    });

    await page.goto("/invoices/new");

    await expect(page.getByText("Select Job to Invoice")).toBeVisible();

    const searchInput = page.getByPlaceholder("Search jobs or customers...");
    await expect(searchInput).toBeVisible();

    // Verify both are visible initially
    await expect(page.getByText("Fix Leak")).toBeVisible();
    await expect(page.getByText("AC Service")).toBeVisible();

    // Search for "Bob"
    await searchInput.fill("Bob");
    await expect(page.getByText("Fix Leak")).toBeVisible();
    await expect(page.getByText("AC Service")).not.toBeVisible();

    // Search for "AC"
    await searchInput.fill("AC");
    await expect(page.getByText("Fix Leak")).not.toBeVisible();
    await expect(page.getByText("AC Service")).toBeVisible();

    // Clear search
    await searchInput.fill("");
    await expect(page.getByText("Fix Leak")).toBeVisible();
    await expect(page.getByText("AC Service")).toBeVisible();
  });

  test("Global Search - Navigation to Customer Profile", async ({ page }) => {
    await page.route(/\/customers\/\?.*search=John.*/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([{ id: "c123", name: "John Doe" }]),
      });
    });

    await page.goto("/search");
    await page.getByPlaceholder("Search...").fill("John");

    await expect(page.getByText("John Doe")).toBeVisible();

    // Click on the result
    await page.getByText("John Doe").click();

    // Verify navigation to client profile
    await page.waitForURL(/.*clients\/c123/);
  });

  test("Global Search - Selection Mode (Customer Selection)", async ({
    page,
  }) => {
    await page.route(/\/customers\/\?.*search=John.*/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([{ id: "c123", name: "John Doe" }]),
      });
    });

    // Navigate with selectMode and returnTo params
    await page.goto("/search?selectMode=customer&returnTo=/jobs/new");

    await page.getByPlaceholder("Search...").fill("John");
    await expect(page.getByText("John Doe")).toBeVisible();

    // Click on the result
    await page.getByText("John Doe").click();

    // Verify navigation back to returnTo with customerId
    await page.waitForURL(/\/jobs\/new.*customerId=c123/);
  });

  test("Global Search - Empty Results", async ({ page }) => {
    // Mock all APIs to return empty
    await page.route(
      /\/customers\/\?search=NonExistent/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/jobs\/\?search=NonExistent/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/invoices\/\?search=NonExistent/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/quotes\/\?search=NonExistent/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/addresses\/\?search=NonExistent/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );
    await page.route(
      /\/expenses\/\?search=NonExistent/,
      async (route) => await route.fulfill({ body: JSON.stringify([]) }),
    );

    await page.goto("/search");
    await page.getByPlaceholder("Search...").fill("NonExistent");

    await expect(
      page.getByText('No results found for "NonExistent"'),
    ).toBeVisible();
  });

  test("Global Search - Update Customer Status", async ({ page }) => {
    await page.route(/\/customers\/\?.*search=John.*/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          { id: 1, name: "John Doe", pipeline_stage: "NOT_CONTACTED" },
        ]),
      });
    });

    // Mock the update API
    let updateCalled = false;
    await page.route(/\/customers\/1/, async (route) => {
      if (
        route.request().method() === "PUT" ||
        route.request().method() === "PATCH"
      ) {
        const payload = route.request().postDataJSON();
        if (payload.pipeline_stage === "CONTACTED") {
          updateCalled = true;
          await route.fulfill({
            status: 200,
            body: JSON.stringify({ ...payload, id: 1 }),
          });
          return;
        }
      }
      await route.continue();
    });

    await page.goto("/search");
    await page.getByPlaceholder("Search...").fill("John");

    await expect(page.getByText("John Doe")).toBeVisible();

    // Select a new status
    const statusSelect = page.locator("select").first();
    await statusSelect.selectOption("CONTACTED");

    // Wait for the mock to be processed and state to update
    await page.waitForResponse(/\/customers\/1/);

    // Verify API call
    expect(updateCalled).toBe(true);

    // Verify local state update (the select value should remain 'CONTACTED')
    await expect(statusSelect).toHaveValue("CONTACTED");
  });
});
