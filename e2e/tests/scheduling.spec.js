import { test, expect } from '@playwright/test';

test.describe('Scheduling & Dispatch', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Schedule Timeline View', async ({ page }) => {
        // Mock List Jobs for Schedule
        await page.route('**/api/jobs*', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([{
                    jobs: [
                        { 
                            id: 1, 
                            description: 'Morning Install', 
                            status: 'PENDING', 
                            scheduled_at: new Date().setHours(9, 0, 0, 0), // 9 AM Today
                            customer: { name: 'Customer A' },
                            address: '123 Main St'
                        },
                        { 
                            id: 2, 
                            description: 'Afternoon Repair', 
                            status: 'PENDING', 
                            scheduled_at: new Date().setHours(14, 0, 0, 0), // 2 PM Today
                            customer: { name: 'Customer B' },
                            address: '456 Oak St'
                        }
                    ]
                }])
            });
        });

        await page.goto('/schedule');
        
        // Verify Jobs are visible
        await expect(page.getByText('Morning Install')).toBeVisible();
        await expect(page.getByText('Customer A')).toBeVisible();
        await expect(page.getByText('9:00')).toBeVisible(); // 9:00 AM
        
        await expect(page.getByText('Afternoon Repair')).toBeVisible();
        await expect(page.getByText('Customer B')).toBeVisible();
    });

    test('Start Job Flow', async ({ page }) => {
        // Mock List Jobs
        await page.route('**/api/jobs*', async (route) => {
             const url = route.request().url();
             if (route.request().method() === 'GET') {
                  await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify([{
                        jobs: [
                            { 
                                id: 101, 
                                description: 'Urgent Fix', 
                                status: 'PENDING', 
                                scheduled_at: new Date().getTime(),
                                customer: { name: 'Dave' }
                            }
                        ]
                    }])
                });
             } else if (route.request().method() === 'PUT' && url.includes('/jobs/101')) {
                 // Update Status
                 const payload = route.request().postDataJSON();
                 expect(payload.status).toBe('IN_PROGRESS');
                 await route.fulfill({
                     status: 200,
                     contentType: 'application/json',
                     body: JSON.stringify({ id: 101, status: 'IN_PROGRESS', begun_at: new Date().toISOString() })
                 });
             } else {
                 await route.continue();
             }
        });

        await page.goto('/schedule');

        // Look for "Start Job" button
        const startBtn = page.getByRole('button', { name: 'Start Job' });
        await expect(startBtn).toBeVisible();
        await startBtn.click();

        // After click, UI should update to "In Progress" or show "Finish Job"
        // The mock update returns 'IN_PROGRESS', and the component optimistic updates or re-renders.
        
        // Wait for UI to reflect change
        await expect(page.getByText('In Progress', { exact: false })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Finish Job' })).toBeVisible();
    });
});
