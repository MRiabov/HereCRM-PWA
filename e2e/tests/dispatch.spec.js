import { test, expect } from '@playwright/test';

test.describe('Dispatch & Logistics', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Team Dispatch Overview', async ({ page }) => {
        // Mock Team & Unassigned Jobs
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Tech One' },
                    { id: 2, name: 'Tech Two' }
                ])
            });
        });
        await page.route('**/api/v1/pwa/jobs/?unscheduled=true', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 102, title: 'Job 2', description: 'Unassigned' }
                ])
            });
        });
        await page.route('**/api/v1/pwa/jobs/?date_from=*', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 101, title: 'Job 1', technician_id: 1 }
                ])
            });
        });

        await page.goto('/dispatch');
        
        await expect(page.getByText('Team Dispatch')).toBeVisible();
        await expect(page.getByText('Tech One')).toBeVisible();
        await expect(page.getByText('Tech Two')).toBeVisible();
    });

    test('Route Preview & Optimization', async ({ page }) => {
        // Mock Routes
        await page.route('**/api/v1/pwa/routing/?date=*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    routes: [
                        {
                            technician: { id: 1, name: 'Tech One' },
                            stops: [
                                { id: 101, address: 'Start Location' },
                                { id: 102, address: '123 Test St' },
                                { id: 103, address: 'End Location' }
                            ],
                            total_distance: 5.5,
                            total_duration: 120
                        }
                    ]
                })
            });
        });

        await page.goto('/route-preview');
        
        await expect(page.getByText('Smart Routing')).toBeVisible();
        await expect(page.getByText('123 Test St')).toBeVisible();

        // Check for Optimize button
        const optimizeBtn = page.getByRole('button', { name: /Optimize/i });
        await expect(optimizeBtn).toBeVisible();
    });

    test('Technician Tracking Map', async ({ page }) => {
        // Mock Real-time Locations
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Tech One', current_latitude: 40.7128, current_longitude: -74.0060 }
                ])
            });
        });

        await page.goto('/dispatch/map');
        
        // Map should be present. Leaflet uses .leaflet-container
        await expect(page.locator('.leaflet-container')).toBeVisible();
        
        // Wait for tech to be visible on map/list
        await expect(page.getByText('Tech One')).toBeVisible();
    });

    test('Proximity Search', async ({ page }) => {
        // Mock Geocoding and Search
        // Proximity search seems to use /routing/geocode or similar
        await page.goto('/proximity-search');
        
        await expect(page.getByPlaceholder(/Search location/i)).toBeVisible();
        
        // Result should appear
        // Mocking the search results
        await page.route('**/api/v1/pwa/customers/?search=*', async (route) => {
             await route.fulfill({
                status: 200,
                body: JSON.stringify([{ id: 1, name: 'Nearby Customer', address: '222 Near St' }])
             });
        });

        await page.getByPlaceholder(/Search location/i).fill('Test');
    });
});
