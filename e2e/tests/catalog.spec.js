import { test, expect } from '@playwright/test';

test.describe('Service Catalog', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Catalog List & Categories', async ({ page }) => {
        // Mock Catalog
        await page.route('**/api/v1/pwa/services/', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'AC Tune-up', description: 'HVAC Service', default_price: 120.00, estimated_duration: 60 },
                    { id: 2, name: 'Boiler Repair', description: 'Plumbing Service', default_price: 250.00, estimated_duration: 120 }
                ])
            });
        });

        await page.goto('/catalog');
        
        await expect(page.getByText('Service Catalog', { exact: false })).toBeVisible();
        await expect(page.getByText('AC Tune-up')).toBeVisible();
        await expect(page.getByText('Boiler Repair')).toBeVisible();
        await expect(page.getByText('$120.00')).toBeVisible();
    });

    test('Create New Service', async ({ page }) => {
        // Mock Service Creation
        await page.route('**/api/v1/pwa/services/', async (route) => {
            if (route.request().method() === 'POST') {
                const payload = route.request().postDataJSON();
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 10, ...payload })
                });
            }
        });

        await page.goto('/catalog/new');

        await page.getByLabel(/Service Name/i).fill('New Awesome Service');
        await page.getByLabel(/Price/i).fill('99.99');
        
        await page.getByRole('button', { name: /Save Service/i }).click();

        await page.waitForURL(/\/catalog$/);
    });
});