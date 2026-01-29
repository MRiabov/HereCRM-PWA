import { test, expect } from '@playwright/test';

test.describe('Customer Requests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Requests List & Details', async ({ page }) => {
        // Mock Requests API
        await page.route('**/api/v1/pwa/requests/?*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { 
                        id: 1, 
                        description: 'Leaking pipe', 
                        status: 'NEW', 
                        urgency: 'MEDIUM',
                        created_at: new Date().toISOString(),
                        customer: { id: 10, name: 'Alice' }
                    }
                ])
            });
        });

        await page.goto('/requests');
        
        await expect(page.getByText('Service Requests', { exact: false })).toBeVisible();
        await expect(page.getByText('Leaking pipe')).toBeVisible();
    });

    test('Create New Request', async ({ page }) => {
        // Mock Request Creation
        await page.route('**/api/v1/pwa/requests/', async (route) => {
            if (route.request().method() === 'POST') {
                const payload = route.request().postDataJSON();
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 500, ...payload, created_at: new Date().toISOString() })
                });
            }
        });

        // Mock Customer Search
        await page.route('**/api/v1/pwa/customers/?search=Alice', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([{ id: 1, name: 'Alice Smith' }])
            });
        });

        await page.goto('/requests/new');

        // Select Customer via Search Screen
        await page.getByText('Select Existing Client').click();
        await page.waitForURL(/\/search\?selectMode=customer.*/);
        
        const searchInput = page.getByPlaceholder('Search...');
        await searchInput.fill('Alice');
        await page.getByText('Alice Smith').first().click();
        
        // Should be back on new request screen
        await expect(page).toHaveURL(/\/requests\/new.*/);
        await expect(page.getByDisplayValue('Alice')).toBeVisible();

        // Fill details
        await page.getByLabel(/Description/i).fill('Test Request');
        
        await page.getByRole('button', { name: /Create Request/i }).click();

        await page.waitForURL(/\/requests$/);
    });
});