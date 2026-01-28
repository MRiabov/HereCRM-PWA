import { test, expect } from '@playwright/test';

test.describe('Customer Management', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate using the sidebar or direct URL. Assuming direct URL for simplicity and speed.
    // Auth state is pre-loaded via global setup.
    await page.goto('/'); 
    await expect(page).not.toHaveURL(/.*sign-in/);
  });

  test('Customer List & Search', async ({ page }) => {
    // Mock the customers list API
    await page.route('**/api/customers*', async (route) => {
      const url = new URL(route.request().url());
      const search = url.searchParams.get('search');
      
      if (search === 'Doe') {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([{ id: 1, name: 'John Doe', email: 'john@example.com', phone: '1234567890' }])
        });
      } else {
         await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([
            { id: 1, name: 'John Doe', email: 'john@example.com', phone: '1234567890' },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '0987654321' }
          ])
        });
      }
    });

    // Navigate to customers page (assuming /search is the main entry or there is a specific /customers page)
    // The "SearchScreen" seems to be the main place for finding things, but let's check if there is a specific customer list.
    // Based on file list, `SearchScreen` is likely the global search. `ClientProfileScreen` is for details.
    // Often there is a "Customers" tab in Search or a dedicated route.
    // Let's assume we use the global search for now as verified in search.spec.js but focus on Customer specific flows.
    
    await page.goto('/search'); // or /customers if it exists, but search.spec.js used /search
    
    // Check initial load
    await expect(page.getByText('John Doe')).toBeVisible();
    await expect(page.getByText('Jane Smith')).toBeVisible();

    // Test Search
    const searchInput = page.getByPlaceholder('Search...');
    await searchInput.fill('Doe');
    await expect(page.getByText('John Doe')).toBeVisible();
    await expect(page.getByText('Jane Smith')).not.toBeVisible();
  });

  test('Create New Customer', async ({ page }) => {
    // Navigate to New Customer Screen
    await page.goto('/customers/new');

    // Mock the POST request
    await page.route('**/api/customers', async (route) => {
      if (route.request().method() === 'POST') {
        const payload = route.request().postDataJSON();
        expect(payload).toMatchObject({
          firstName: 'New',
          lastName: 'User',
          email: 'new@example.com'
        });
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify({ id: 99, ...payload, name: 'New User' })
        });
      } else {
        await route.continue();
      }
    });

    // Fill form
    await page.getByLabel('First Name').fill('New');
    await page.getByLabel('Last Name').fill('User');
    await page.getByLabel('Email').fill('new@example.com');
    await page.getByLabel('Phone').fill('5551234567');

    // Submit
    await page.getByRole('button', { name: 'Save' }).click();

    // Should redirect to the new customer profile or similar
    // We expect navigation to /clients/99 or similar
    await page.waitForURL(/\/clients\/99/);
  });

  test('Edit Customer', async ({ page }) => {
    // Mock GET customer
    await page.route('**/api/customers/1', async (route) => {
        if (route.request().method() === 'GET') {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ id: 1, firstName: 'John', lastName: 'Doe', name: 'John Doe', email: 'john@example.com' })
            });
        } else if (route.request().method() === 'PUT' || route.request().method() === 'PATCH') {
             const payload = route.request().postDataJSON();
             expect(payload.email).toBe('updated@example.com');
             await route.fulfill({
                 status: 200,
                 contentType: 'application/json',
                 body: JSON.stringify({ id: 1, ...payload })
             });
        }
    });

    await page.goto('/customers/edit/1');

    // Verify pre-fill
    await expect(page.getByLabel('First Name')).toHaveValue('John');
    await expect(page.getByLabel('Email')).toHaveValue('john@example.com');

    // Change value
    await page.getByLabel('Email').fill('updated@example.com');
    await page.getByRole('button', { name: 'Save' }).click();

    // Verify redirect back to profile
    await page.waitForURL(/\/clients\/1/);
  });
});
