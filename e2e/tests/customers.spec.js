import { test, expect } from "@playwright/test";

test.describe("Customer Management", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate using the sidebar or direct URL. Assuming direct URL for simplicity and speed.
    // Auth state is pre-loaded via global setup.
    await page.goto("/");
    await expect(page).not.toHaveURL(/.*sign-in/);
  });

  test("Customer List & Search", async ({ page }) => {
    // Mock the customers list API
    await page.route(/\/customers\//, async (route) => {
      const url = new URL(route.request().url());
      const search = url.searchParams.get("search");

      if (search === "Doe") {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([
            {
              id: 1,
              name: "John Doe",
              email: "john@example.com",
              phone: "1234567890",
            },
          ]),
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([
            {
              id: 1,
              name: "John Doe",
              email: "john@example.com",
              phone: "1234567890",
            },
            {
              id: 2,
              name: "Jane Smith",
              email: "jane@example.com",
              phone: "0987654321",
            },
          ]),
        });
      }
    });

    await page.goto("/search?activeFilter=Customers");

    // Check initial load
    await expect(page.getByRole("heading", { name: "John Doe" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Jane Smith" }),
    ).toBeVisible();

    // Test Search
    const searchInput = page.getByPlaceholder("Search...");
    await searchInput.fill("Doe");
    await expect(page.getByRole("heading", { name: "John Doe" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Jane Smith" }),
    ).not.toBeVisible();
  });

  test("Create New Customer", async ({ page }) => {
    // Navigate to New Customer Screen
    await page.goto("/customers/new");

    // Mock the POST request
    await page.route(/\/customers\//, async (route) => {
      if (route.request().method() === "POST") {
        const payload = route.request().postDataJSON();
        expect(payload).toMatchObject({
          first_name: "New",
          last_name: "User",
          email: "new@example.com",
        });
        await route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify({ id: 99, ...payload, name: "New User" }),
        });
      } else {
        await route.continue();
      }
    });

    // Fill form
    await page.getByLabel("First Name").fill("New");
    await page.getByLabel("Last Name").fill("User");
    await page.getByLabel("Email").fill("new@example.com");
    await page.getByLabel("Mobile Phone").fill("5551234567");

    // Submit
    await page.getByRole("button", { name: /Save/i }).click();

    // Should redirect back (usually search or previous page)
    // The component does navigate(-1)
  });

  test("Edit Customer", async ({ page }) => {
    // Mock GET customer
    await page.route(/\/api\/v1\/pwa\/customers\/1/, async (route) => {
      if (route.request().method() === "GET") {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            id: 1,
            first_name: "John",
            last_name: "Doe",
            name: "John Doe",
            email: "john@example.com",
          }),
        });
      } else if (
        route.request().method() === "PATCH" ||
        route.request().method() === "PUT"
      ) {
        const payload = route.request().postDataJSON();
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ id: 1, ...payload }),
        });
      }
    });

    await page.goto("/customers/1/edit");
    await expect(
      page.getByRole("heading", { name: /Edit Customer/i }),
    ).toBeVisible();

    // Verify pre-fill
    const firstNameInput = page.locator('input[name="firstName"]');
    const emailInput = page.locator('input[name="email"]');

    await expect(firstNameInput).toHaveValue("John");
    await expect(emailInput).toHaveValue("john@example.com");

    // Change value
    await emailInput.fill("updated@example.com");
    await page.getByRole("button", { name: /Save Changes/i }).click();
  });
});
