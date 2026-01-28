import { test, expect } from '@playwright/test';

test.describe('Dispatch & Logistics', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Team Dispatch Overview', async ({ page }) => {
        // Mock Team & Unassigned Jobs
        await page.route('**/api/dispatch/overview', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    technicians: [
                        { id: 1, name: 'Tech One', jobs: [{ id: 101, title: 'Job 1' }] },
                        { id: 2, name: 'Tech Two', jobs: [] }
                    ],
                    unassigned_jobs: [{ id: 102, title: 'Job 2' }]
                })
            });
        });

        await page.goto('/dispatch');
        
        await expect(page.getByText('Team Dispatch')).toBeVisible();
        await expect(page.getByText('Tech One')).toBeVisible();
        await expect(page.getByText('Tech Two')).toBeVisible();
        await expect(page.getByText('Job 1')).toBeVisible();
        await expect(page.getByText('Job 2')).toBeVisible();
    });

    test('Route Preview & Optimization', async ({ page }) => {
        // Mock Routes
        await page.route('**/api/dispatch/routes*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    {
                        technician_id: 1,
                        stops: [
                            { id: 101, address: 'Start Location' },
                            { id: 102, address: '123 Test St' },
                            { id: 103, address: 'End Location' }
                        ],
                        total_distance: 5.5,
                        total_duration: 120
                    }
                ])
            });
        });

        await page.goto('/route-preview');
        
        await expect(page.getByText('Route Preview')).toBeVisible();
        await expect(page.getByText('123 Test St')).toBeVisible();
        await expect(page.getByText('5.5 km', { exact: false })).toBeVisible();

        // Check for Optimize button
        const optimizeBtn = page.getByRole('button', { name: /Optimize/i });
        await expect(optimizeBtn).toBeVisible();
    });

    test('Technician Tracking Map', async ({ page }) => {
        // Mock Real-time Locations
        await page.route('**/api/dispatch/tracking', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Tech One', lat: 40.7128, lng: -74.0060, last_updated: new Date().toISOString() }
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
        await page.route('**/api/proximity-search*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Nearby Job', distance: 1.2, address: '222 Near St' }
                ])
            });
        });

        await page.goto('/proximity-search');
        
        await expect(page.getByPlaceholder(/Enter location/i)).toBeVisible();
        
        // Fill location (assuming we select from autocomplete or just type)
        await page.getByPlaceholder(/Enter location/i).fill('Current Location');
        
        // Result should appear
        await expect(page.getByText('Nearby Job')).toBeVisible();
        await expect(page.getByText('1.2 km', { exact: false })).toBeVisible();
    });
});
