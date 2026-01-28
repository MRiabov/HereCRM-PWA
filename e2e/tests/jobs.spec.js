import { test, expect } from '@playwright/test';

test.describe('Jobs & Pipeline', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Pipeline View', async ({ page }) => {
        // Mock Dashboard Stats (Funnel)
        await page.route('**/api/dashboard/stats', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    pipeline_breakdown: {
                        'NOT_CONTACTED': { count: 10, value: 5000 },
                        'CONTACTED': { count: 5, value: 2000 },
                        'QUOTED': { count: 2, value: 1000 },
                        'CONVERTED_ONCE': { count: 0, value: 0 },
                        'CONVERTED_RECURRENT': { count: 0, value: 0 },
                        'LOST': { count: 1, value: 0 }
                    }
                })
            });
        });

        // Mock Customers List for Pipeline
        await page.route('**/api/customers*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Lead One', pipeline_stage: 'NOT_CONTACTED', job_count: 0 },
                    { id: 2, name: 'Lead Two', pipeline_stage: 'CONTACTED', job_count: 1 }
                ])
            });
        });

        await page.goto('/pipeline');

        // Verify some stats are visible
        await expect(page.getByText('Lead', { exact: true })).toBeVisible(); // Stage label
        // 'Lead' is labeled 'CONTACTED' in code labels array? 
        // Code: { key: 'CONTACTED', label: 'Lead' ... }
        
        // Verify customer list
        await expect(page.getByText('Lead One')).toBeVisible();
        await expect(page.getByText('Lead Two')).toBeVisible();

        // Click a stage filter (e.g., "Lead")
        // The stage is visually rendered. We can find by text "Lead" which is the label.
        await page.getByText('Lead', { exact: true }).click();
        
        // The URL param or internal state might change. The mock should ideally react if we wanted to test filtering strictly,
        // but for now verifying it doesn't crash is good.
    });

    test('Create New Job', async ({ page }) => {
        // Navigate to New Job
        await page.goto('/jobs/new');

        // Mock Customer Search
        await page.route('**/api/customers?search=Bob', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Bob Builder', address: '123 Sol Rd' }
                ])
            });
        });

        // Mock Job Creation
        await page.route('**/api/jobs', async (route) => {
            if (route.request().method() === 'POST') {
                const payload = route.request().postDataJSON();
                expect(payload).toMatchObject({
                    customerId: 1,
                    description: 'Fix the roof'
                });
                await route.fulfill({
                    status: 201, 
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 101, ...payload })
                });
            }
        });

        // Helper to find customer
        // Assuming there is a searchable dropdown or similar
        // Since I don't know the exact UI of "NewJobScreen", I'll make best guess based on `integration.spec.js` / `search.spec.js` patterns 
        // or standard interactions. If it fails, I'll need to inspect `NewJobScreen`.
        // Usually "Select Customer" input.
        
        const customerInput = page.getByPlaceholder(/search.*customer/i);
        await expect(customerInput).toBeVisible();
        await customerInput.fill('Bob');
        await page.getByText('Bob Builder').click();

        // Fill Job Details
        await page.getByLabel('Description').fill('Fix the roof');
        
        // Submit
        await page.getByRole('button', { name: /save|create/i }).click();

        // Expect redirect
        await page.waitForURL(/\/jobs\/101/);
    });
});
