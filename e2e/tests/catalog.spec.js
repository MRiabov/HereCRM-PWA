import { test, expect } from '@playwright/test';

test.describe('Service Catalog', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Catalog List & Categories', async ({ page }) => {
        // Mock Catalog
        await page.route('**/api/catalog/services*', async (route) => {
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
        await expect(page.getByText('HVAC')).toBeVisible();
        await expect(page.getByText('$120.00')).toBeVisible();
    });

    test('Create New Service', async ({ page }) => {
        // Mock Service Creation
        await page.route('**/api/catalog/services', async (route) => {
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

        await page.getByLabel(/Service Name/i).fill('New Awesome Service');
        await page.getByLabel(/Category/i).fill('General');
        await page.getByLabel(/Price/i).fill('99.99');
        
        await page.getByRole('button', { name: /Save/i }).click();

        await page.waitForURL(/\/catalog$/);
    });

    test('Filter Catalog by Category', async ({ page }) => {
        await page.route('**/api/catalog/services*', async (route) => {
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

        // Click Category Filter (assuming there are filter buttons or a dropdown)
        // Let's assume there's a button for 'HVAC'
        const hvacFilter = page.getByRole('button', { name: 'HVAC', exact: true });
        await hvacFilter.click();

        await expect(page.getByText('AC Tune-up')).toBeVisible();
        await expect(page.getByText('Boiler Repair')).not.toBeVisible();
    });
});
