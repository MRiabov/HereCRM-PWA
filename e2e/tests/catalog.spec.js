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
                    { id: 1, name: 'AC Tune-up', category: 'HVAC', price: 120.00 },
                    { id: 2, name: 'Boiler Repair', category: 'Plumbing', price: 250.00 }
                ])
            });
        });

        await page.goto('/catalog');
        
        await expect(page.getByText('Service Catalog')).toBeVisible();
        await expect(page.getByText('AC Tune-up')).toBeVisible();
        await expect(page.getByText('Boiler Repair')).toBeVisible();
        // Category might be displayed as a badge
        await expect(page.getByText('HVAC')).toBeVisible();
    });

    test('Create New Service', async ({ page }) => {
        // Mock Service Creation
        await page.route('**/api/v1/pwa/services/', async (route) => {
            if (route.request().method() === 'POST') {
                const payload = route.request().postDataJSON();
                expect(payload.name).toBe('New Awesome Service');
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 10, ...payload })
                });
            }
        });

        await page.goto('/catalog/new');

        // Check NewServiceScreen.jsx for actual labels
        await page.getByLabel(/Name/i).fill('New Awesome Service');
        await page.getByLabel(/Category/i).fill('General');
        await page.getByLabel(/Base Price/i).fill('99.99');
        
        await page.getByRole('button', { name: /Save Service/i }).click();

        await page.waitForURL(/\/catalog$/);
    });

    test('Filter Catalog by Category', async ({ page }) => {
        await page.route('**/api/v1/pwa/services/', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'AC Tune-up', category: 'HVAC' },
                    { id: 2, name: 'Boiler Repair', category: 'Plumbing' }
                ])
            });
        });

        await page.goto('/catalog');
        
        await expect(page.getByText('AC Tune-up')).toBeVisible();
        await expect(page.getByText('Boiler Repair')).toBeVisible();

        // Click Category Filter
        const hvacFilter = page.getByText('HVAC', { exact: true }).first();
        await hvacFilter.click();

        // If filtering is client-side, it should hide Boiler Repair
        await expect(page.getByText('Boiler Repair')).not.toBeVisible();
    });
});
