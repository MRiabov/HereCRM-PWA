import { test, expect } from '@playwright/test';

test.describe('Jobs & Pipeline', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Pipeline View', async ({ page }) => {
        page.on('request', request => console.log(`[REQUEST] ${request.url()}`));
        // Mock Pipeline Stats (Funnel)
        await page.route('**/api/v1/pwa/customers/stats', async (route) => {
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

        // Mock Customers list (matches /customers/ or /customers/?...)
        await page.route(/\/api\/v1\/pwa\/customers\/(\?.*)?$/, async (route) => {
            console.log(`[MOCK] Fulfilling customer list for ${route.request().url()}`);
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Lead One', pipeline_stage: 'CONTACTED', job_count: 1, total_value: 500 },
                    { id: 2, name: 'Lead Two', pipeline_stage: 'CONTACTED', job_count: 0, total_value: 0 }
                ])
            });
        });


        await page.goto('/pipeline');
        
        // Wait for header to be sure page loaded
        await expect(page.locator('h1')).toContainText('Sales Pipeline');
        
        // Verify some stats are visible (funnel stages)
        // Pipeline stats use .funnel-stage or .funnel-stage-last
        await expect(page.locator('.funnel-stage, .funnel-stage-last').filter({ hasText: 'Lead' })).toBeVisible({ timeout: 10000 }); 
        
        // Verify customer list
        await expect(page.getByText('Lead One')).toBeVisible();
        await expect(page.getByText('Lead Two')).toBeVisible();

        // Click a stage filter (e.g., "Lead")
        await page.locator('.funnel-stage, .funnel-stage-last').filter({ hasText: 'Lead' }).click();
    });

    test('Create New Job', async ({ page }) => {
        // Navigate to New Job
        await page.goto('/jobs/new');

        // Mock Customer Search
        await page.route(/\/customers\/\?search=Bob/, async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Bob Builder', address: '123 Sol Rd' }
                ])
            });
        });

        // Mock Job Creation
        // Mock Job Creation
        await page.route('**/api/v1/pwa/jobs', async (route) => {
            if (route.request().method() === 'POST') {
                const payload = route.request().postDataJSON();
                await route.fulfill({
                    status: 201, 
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 101, ...payload })
                });
            }
        });
        
        // Mock Customer Creation (since we are creating new one)
        await page.route('**/api/v1/pwa/customers', async (route) => {
             if (route.request().method() === 'POST') {
                 await route.fulfill({
                    status: 201,
                    json: { id: 900, name: 'New Client' }
                 });
             }
        });

        // Submit without filling - should fail validation
        await page.waitForLoadState('domcontentloaded');
        const createBtn = page.locator('button:has-text("Create Job")');
        await createBtn.waitFor({ state: 'visible' });
        await createBtn.click();
        
        // Expect validation errors
        await expect(page.getByText('Please fix the errors below to continue.')).toBeVisible();
        await expect(page.getByText('First name is required')).toBeVisible();
        await expect(page.getByText('Please enter a valid address')).toBeVisible();

        // Fill New Customer Details
        await page.fill('input[name="firstName"]', 'Bob');
        await page.fill('input[name="lastName"]', 'Builder');
        // Use exact name for AddressAutocomplete check
        await page.fill('input[name="propertyAddress"]', '123 Sol Rd');
        
        // Fill Job Details
        await page.fill('input[name="jobTitle"]', 'Fix the roof');
        
        // Add Line Item
        await page.locator('input[placeholder="Description"]').first().fill('Roofing');
        
        // Submit
        await createBtn.click();
    });
});
