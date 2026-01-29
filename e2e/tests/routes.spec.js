import { test, expect } from '@playwright/test';

test.describe('Route Preview E2E', () => {
    test.beforeEach(async ({ page }) => {
        // Mock Route Preview Data
        await page.route('**/api/v1/pwa/routes/preview', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    date: new Date().toISOString(),
                    metrics: {
                        total_duration: 7200, // 2 hours
                        total_distance: 50000, // 50 km
                        jobs_assigned: 5,
                        unassigned_count: 1
                    },
                    routes: [
                        {
                            employee_id: 101,
                            steps: [
                                {
                                    job_id: 1,
                                    arrival_time: new Date().toISOString(),
                                    job: {
                                        id: 1,
                                        latitude: 53.3498,
                                        longitude: -6.2603,
                                        description: 'Fix Leak',
                                        customer: { name: 'Route Customer A' }
                                    }
                                }
                            ]
                        }
                    ],
                    unassigned_jobs: [
                        { id: 99, description: 'Too far', customer: { name: 'Distant Customer' } }
                    ]
                })
            });
        });

        // Mock Apply Schedule
        await page.route('**/api/v1/pwa/routes/apply', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ message: 'Schedule applied successfully!' })
            });
        });

        // Mock Settings
        await page.route('**/api/v1/pwa/settings/workflow', async (route) => {
            await route.fulfill({
                status: 200,
                json: { 
                  workflow_invoicing: 'optional',
                  workflow_quoting: 'optional',
                  seat_count: 5
                }
            });
        });
    
        await page.route('**/api/v1/pwa/business/info', async (route) => {
          await route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test Biz', id: 1 }) });
        });
    
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
          await route.fulfill({ status: 200, body: JSON.stringify([]) });
        });
    
        await page.route('**/api/v1/pwa/user/integrations', async (route) => {
          await route.fulfill({ status: 200, body: JSON.stringify({ google_calendar: { connected: false } }) });
        });

        // Ensure user is manager/owner
        await page.addInitScript(() => {
            window.localStorage.setItem('__E2E_MOCK_ROLE__', 'MANAGER');
        });

        await page.goto('/route-preview');
    });

    test('should render route preview summary', async ({ page }) => {
        await expect(page.getByText('Route Preview', { exact: true })).toBeVisible();
        
        // Verify metrics
        // Use text locators to find the values relative to labels
        // "Total Duration" -> "2.0"
        await expect(page.locator('div').filter({ hasText: 'Total Duration' }).filter({ hasText: '2.0' })).toBeVisible();
        
        // "Total Dist." -> "50.0"
         await expect(page.locator('div').filter({ hasText: 'Total Dist.' }).filter({ hasText: '50.0' })).toBeVisible();
        
        // Verify Unassigned job warning
        await expect(page.getByText('Unassigned Jobs (1)')).toBeVisible();
        await expect(page.getByText('Distant Customer')).toBeVisible();
    });

    test('should apply schedule', async ({ page }) => {
        // Mock checking applied
        // Click apply
        const applyBtn = page.getByRole('button', { name: 'Apply Optimized Schedule' });
        await expect(applyBtn).toBeEnabled();
        
        // Setup dialog handler for alert
        page.on('dialog', async dialog => {
            expect(dialog.message()).toContain('Schedule applied successfully!');
            await dialog.accept();
        });

        await applyBtn.click();
        
        // Should navigate to dispatch
        await page.waitForURL('**/dispatch');
    });

    test('should show job details on map marker click', async ({ page }) => {
        // Wait for map and markers to render
        // Leaflet markers have class 'leaflet-marker-icon'
        // We might need to wait a bit as map renders asynchronously
        await page.waitForSelector('.leaflet-marker-icon');
        
        // Click the first marker (our route job)
        // Note: Leaflet might render shadow pane icons too, so ensure we click the icon itself
        const marker = page.locator('.leaflet-marker-icon').first();
        await marker.click();

        // Check for popup content
        // Popup content is in .leaflet-popup-content
        const popup = page.locator('.leaflet-popup-content');
        await expect(popup).toBeVisible();
        
        // Verify Content from mock
        await expect(popup).toContainText('Route Customer A');
        await expect(popup).toContainText('Fix Leak');
        
        // arrival time verification might be tricky due to timezone/locale, 
        // but we can check if it contains a time or just checks visibility of name/desc
    });
});
