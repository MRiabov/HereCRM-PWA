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
                    { id: 102, description: 'Unassigned Job', status: 'PENDING', employee: null }
                ])
            });
        });
        // Mock Scheduled Jobs
        await page.route('**/api/v1/pwa/jobs/?date_from=*', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 101, description: 'Job 1', technician_id: 1, status: 'PENDING', employee: { id: 1, name: 'Tech One' } }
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
                    metrics: { total_distance: 5000, total_duration: 3600, jobs_assigned: 2, unassigned_count: 0 },
                    routes: [
                        {
                            employee_id: 1,
                            employee_name: 'Tech One',
                            steps: [
                                { job_id: 101, job: { id: 101, description: '123 Test St', status: 'PENDING' } }
                            ]
                        }
                    ],
                    unassigned_jobs: []
                })
            });
        });

        await page.goto('/route-preview');
        
        await expect(page.getByText('Route Preview', { exact: false })).toBeVisible();
        await expect(page.getByText('123 Test St')).toBeVisible();
    });

    test('Technician Tracking Map', async ({ page }) => {
        // Mock Real-time Locations
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 2, name: 'Tech One', role: 'TECHNICIAN', current_latitude: 40.7128, current_longitude: -74.0060 }
                ])
            });
        });

        await page.goto('/dispatch/map');
        
        await expect(page.locator('.leaflet-container')).toBeVisible();
        await expect(page.getByText('Tech One')).toBeVisible();
    });
});