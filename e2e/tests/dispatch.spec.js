import { test, expect } from '@playwright/test';

test.describe('Dispatch & Logistics', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Team Dispatch Overview', async ({ page }) => {
        // Mock Team
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'Tech One', role: 'TECHNICIAN' },
                    { id: 2, name: 'Tech Two', role: 'TECHNICIAN' }
                ])
            });
        });
        // Mock Unscheduled Jobs
        await page.route('**/api/v1/pwa/jobs/?unscheduled=true', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { jobs: [{ id: 102, description: 'Unassigned Job', status: 'PENDING', employee: null }] }
                ])
            });
        });
        // Mock Scheduled Jobs
        await page.route('**/api/v1/pwa/jobs/?date_from=*', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { jobs: [{ id: 101, description: 'Job 1', technician_id: 1, status: 'PENDING', employee: { id: 1, name: 'Tech One' } }] }
                ])
            });
        });

        await page.goto('/dispatch');
        
        await expect(page.getByText('Team Dispatch', { exact: false })).toBeVisible();
        await expect(page.getByText('Tech One')).toBeVisible();
    });

    test('Route Preview & Optimization', async ({ page }) => {
        // Mock Routes
        await page.route('**/api/v1/pwa/routing/?date=*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    date: '2024-03-20',
                    metrics: { total_distance: 5000, total_duration: 3600, jobs_assigned: 1, unassigned_count: 0 },
                    routes: [
                        {
                            employee_id: 1,
                            employee_name: 'Tech One',
                            steps: [
                                { job_id: 101, job: { id: 101, description: '123 Test St', status: 'PENDING', latitude: 53.3498, longitude: -6.2603, customer: { name: 'Customer One' } }, arrival_time: '2024-03-20T09:00:00Z' }
                            ]
                        }
                    ],
                    unassigned_jobs: []
                })
            });
        });

        await page.goto('/route-preview');
        
        await expect(page.getByText('Route Preview', { exact: false })).toBeVisible();
        // Wait for summary and use case-insensitive check
        await page.waitForSelector('text=Route Summary');
        await expect(page.getByText('Total Duration', { exact: false })).toBeVisible();
    });

    test('Technician Tracking Map', async ({ page }) => {
        // Mock Real-time Locations (Need 2+ to show team dropdown)
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 2, name: 'Tech One', role: 'TECHNICIAN', current_latitude: 40.7128, current_longitude: -74.0060 },
                    { id: 3, name: 'Tech Two', role: 'TECHNICIAN', current_latitude: 40.7129, current_longitude: -74.0061 }
                ])
            });
        });
        
        // Mock Jobs for map
        await page.route('**/api/v1/pwa/jobs/?*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { jobs: [{ id: 101, description: 'Job 1', latitude: 40.7128, longitude: -74.0060, status: 'PENDING' }] }
                ])
            });
        });

        await page.goto('/dispatch/map');
        
        await expect(page.locator('.leaflet-container')).toBeVisible();
        // Dropdown might take a moment to appear after fetch
        await expect(page.locator('header select')).toBeVisible();
        await expect(page.locator('header select')).toContainText('Tech One');
    });
});