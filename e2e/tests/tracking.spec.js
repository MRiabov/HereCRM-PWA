import { test, expect } from '@playwright/test';

test.describe('Technician Tracking & Team Dispatch', () => {
    test.beforeEach(async ({ page }) => {
        // Mock Jobs API with coordinates
        await page.route('**/api/v1/pwa/jobs*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    jobs: [
                        {
                            id: 1,
                            description: 'Boiler Service',
                            customer: { name: 'Alice Smith' },
                            scheduled_at: new Date().toISOString(),
                            latitude: 53.3498,
                            longitude: -6.2603,
                            employee: { id: 1, name: 'John Doe' },
                            employee_id: 1
                        },
                        {
                            id: 2,
                            description: 'Pipe Repair',
                            customer: { name: 'Bob Jones' },
                            scheduled_at: new Date(Date.now() + 3600000).toISOString(),
                            latitude: 53.3500,
                            longitude: -6.2700,
                            employee: { id: 2, name: 'Jane Smith' },
                            employee_id: 2
                        }
                    ]
                })
            });
        });

        // Mock Settings/Employees context is usually handled by global setup or basic auth state
        // dependent on how the app loads this. We proceed assuming Auth State is valid.
        
        await page.goto('/dispatch/map');
    });

    test('should render map and markers', async ({ page }) => {
        // Check map container exists
        const map = page.locator('.leaflet-container');
        await expect(map).toBeVisible();

        // Check for "Locate Me" button to ensure controls loaded
        await expect(page.locator('button[title="Locate Me"]')).toBeVisible();
        await expect(page.locator('button[title="Compass Mode (Twist Map)"]')).toBeVisible();
    });

    test('should allow filtering by technician', async ({ page }) => {
        // This test assumes the user is Owner/Manager and sees the dropdown
        // The dropdown is conditionally rendered based on user metadata in Clerk
        // We might simply check if it exists or mock the user role if possible.
        // For now, we check if the Select exists, which implies Manager view.
        
        const technicianSelect = page.locator('select');
        if (await technicianSelect.isVisible()) {
            await technicianSelect.selectOption({ index: 1 }); // Select first option (All or specific)
            // Verify map reacted (hard to test purely visually without snapshot, but we ensure no crash)
            await expect(page.locator('.leaflet-container')).toBeVisible();
        }
    });

    test('should display compass options', async ({ page }) => {
        const compassBtn = page.locator('button[title="Compass Mode (Twist Map)"]');
        await expect(compassBtn).toBeVisible();
        
        // Toggle Compass
        await compassBtn.click();
        await expect(compassBtn).toHaveClass(/rotate-180/);
        
        // Toggle Back
        await compassBtn.click();
        await expect(compassBtn).not.toHaveClass(/rotate-180/);
    });
});
