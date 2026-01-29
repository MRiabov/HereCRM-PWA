import { test, expect } from '@playwright/test';

test.describe('Sales Pipeline E2E', () => {
  test.beforeEach(async ({ page }) => {
    // 1. Mock API calls
    await page.route('**/api/v1/pwa/pipeline/stats', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          pipeline_breakdown: {
            'NOT_CONTACTED': { count: 10, value: 5000 },
            'CONTACTED': { count: 5, value: 2500 },
            'QUOTED': { count: 3, value: 1500 },
            'CONVERTED_ONCE': { count: 2, value: 1000 },
            'LOST': { count: 1, value: 0 }
          }
        })
      });
    });

    await page.route('**/api/v1/pwa/customers*', async (route) => {
      if (route.request().method() === 'GET') {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([
              { 
                  id: 1, 
                  name: 'Alice Pipeline', 
                  job_count: 1, 
                  total_value: 500, 
                  pipeline_stage: 'NOT_CONTACTED',
                  phone: '1234567890'
              },
              { 
                  id: 2, 
                  name: 'Bob Pipeline', 
                  job_count: 3, 
                  total_value: 1500, 
                  pipeline_stage: 'CONTACTED',
                  phone: '0987654321'
              }
            ])
          });
      } else if (route.request().method() === 'PATCH') {
          const payload = route.request().postDataJSON();
          // Echo back the update
          await route.fulfill({
              status: 200,
              contentType: 'application/json',
              body: JSON.stringify({ id: 1, ...payload })
          });
      }
    });

    // 2. Ensure user is manager/owner to access pipeline
    await page.addInitScript(() => {
        window.localStorage.setItem('__E2E_MOCK_ROLE__', 'MANAGER');
    });

    // 3. Mock settings to ensure pipeline stages are enabled
    await page.route('**/api/v1/pwa/settings/workflow', async (route) => {
        await route.fulfill({
            status: 200,
            json: { 
              workflow_pipeline_quoted_stage: true,
              workflow_invoicing: 'optional',
              workflow_quoting: 'optional',
              seat_count: 5
            }
        });
    });

    await page.route('**/api/v1/pwa/business/info', async (route) => {
      await route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test Biz', id: 1 }) });
    });

    await page.route('**/api/v1/pwa/business/employees', async (route) => {
      await route.fulfill({ status: 200, body: JSON.stringify([]) });
    });

    await page.route('**/api/v1/pwa/user/integrations', async (route) => {
      await route.fulfill({ status: 200, body: JSON.stringify({ google_calendar: { connected: false } }) });
    });

    await page.goto('/pipeline');
  });

  test('should render pipeline funnel correctly', async ({ page }) => {
    // Check for header
    await expect(page.locator('h1').filter({ hasText: 'Sales Pipeline' })).toBeVisible();

    // Wait for loading to finish
    await expect(page.getByText('Analyzing your sales funnel')).not.toBeVisible();
    
    // Check for funnel stages
    // Use case-insensitive matching because of CSS transform
    await expect(page.getByText('Not Contacted', { exact: false })).toBeVisible();
    await expect(page.getByText('Lead', { exact: false })).toBeVisible();
    await expect(page.getByText('Quoted', { exact: false })).toBeVisible();
    await expect(page.getByText('Lost', { exact: false })).toBeVisible();
    
    // Verify counts from mock
    // "Not Contacted" count is 10. Use exact=true to avoid matching substrings like "100"
    // Also scope it to the funnel stage to avoid matching unrelated "10"s
    const funnel = page.locator('.funnel-stage').first();
    // Use filter to be more precise if needed, or just look for text inside
    await expect(funnel).toContainText('10'); 
  });

  test('should filter customers by clicking a stage', async ({ page }) => {
    // Wait for loading to finish
    await expect(page.getByText('Analyzing your sales funnel')).not.toBeVisible();

    // Click on "Not Contacted" stage
    // Target the specific funnel stage element that contains the text
    const stage = page.locator('.funnel-stage').filter({ hasText: 'Not Contacted' });
    await stage.click();

    // The component should update selection state. 
    // It calls API again with pipeline_stage filter.
    // We can verify visual feedback or header change
    await expect(page.locator('h2')).toContainText('Not Contacted Customers');
    
    // Click again to deselect
    await stage.click();
    await expect(page.locator('h2')).toContainText('All Customers');
  });

  test('should update customer stage interaction', async ({ page }) => {
    // Find customer Alice
    const aliceCard = page.locator('div', { hasText: 'Alice Pipeline' }).last();
    
    // Find the select dropdown
    const select = aliceCard.locator('select');
    
    // Initial color check (NOT_CONTACTED should be blue-600)
    await expect(select).toHaveClass(/text-blue-600/);

    // Change value to CONTACTED (Lead) - should be blue-500
    // Mock the PATCH request and verify payload
    const patchPromise = page.waitForRequest(request => 
      request.url().includes('/api/v1/pwa/customers/1') && request.method() === 'PATCH'
    );

    await select.selectOption('CONTACTED');
    
    const request = await patchPromise;
    const postData = request.postDataJSON();
    expect(postData.pipeline_stage).toBe('CONTACTED');

    // UI should update optimistically or after response
    await expect(select).toHaveValue('CONTACTED');
    await expect(select).toHaveClass(/text-blue-500/);
  });

  test('should navigate to client profile', async ({ page }) => {
    // Find customer Alice
    const aliceCard = page.locator('div', { hasText: 'Alice Pipeline' }).last();
    
    // Find View Profile button
    const profileBtn = aliceCard.locator('button:has-text("View Profile")');
    await profileBtn.click();
    
    // Verify navigation
    await expect(page).toHaveURL(/\/clients\/1/);
  });
});
