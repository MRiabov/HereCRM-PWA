import { test, expect } from '@playwright/test';

test.describe('Client Profile & History', () => {
    test.beforeEach(async ({ page }) => {
        // Mock SettingsContext dependencies to prevent loading blocks
        await page.route('**/api/v1/pwa/business/info', async route => route.fulfill({ status: 200, body: JSON.stringify({ id: 1 }) }));
        await page.route('**/api/v1/pwa/settings/workflow', async route => route.fulfill({ status: 200, body: JSON.stringify({}) }));
        await page.route('**/api/v1/pwa/business/employees', async route => route.fulfill({ status: 200, body: JSON.stringify([]) }));
        await page.route('**/api/v1/pwa/user/integrations', async route => route.fulfill({ status: 200, body: JSON.stringify({}) }));

        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Profile Loading & Details', async ({ page }) => {
        // Mock Customer Data
        await page.route('**/api/v1/pwa/customers/1', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    id: 1,
                    first_name: 'John',
                    last_name: 'Doe',
                    name: 'John Doe',
                    email: 'john@example.com',
                    phone: '555-123-4567',
                    street: '123 Main St',
                    city: 'Metropolis',
                    zip: '10001',
                    pipeline_stage: 'CONTACTED'
                })
            });
        });

        // Mock Empty Job History
        await page.route('**/api/v1/pwa/jobs/?customer_id=1', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([])
            });
        });

        await page.goto('/clients/1');

        // Verify Details
        await expect(page.getByRole('heading', { name: 'John Doe' })).toBeVisible();
        // The component prioritizes 'street' if present and doesn't concatenate unless fields are missing.
        // So we expect just '123 Main St'. It appears twice (header and details), so we check visibility of the first one or simply that it exists.
        await expect(page.getByText('123 Main St', { exact: true }).first()).toBeVisible();
        
        // Verify Contact Buttons (icon and label share the same text)
        await expect(page.getByText('call', { exact: true }).first()).toBeVisible();
        await expect(page.getByText('message', { exact: true }).first()).toBeVisible();
        await expect(page.getByText('email', { exact: true }).first()).toBeVisible();
        await expect(page.getByText('map', { exact: true }).first()).toBeVisible();

        // Verify Pipeline Stage
        await expect(page.getByText('CONTACTED')).toBeVisible();
    });

    test('Job History List', async ({ page }) => {
        // Mock Customer
        await page.route('**/api/v1/pwa/customers/2', async (route) => {
            await route.fulfill({
                status: 200,
                body: JSON.stringify({ 
                    id: 2, 
                    name: 'Jane Smith', 
                    pipeline_stage: 'WON',
                    email: 'jane@example.com',
                    phone: '555-555-5555'
                })
            });
        });

        // Mock Jobs
        await page.route('**/api/v1/pwa/jobs/?customer_id=2', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    {
                        id: 101,
                        description: 'AC Repair',
                        value: 150.00,
                        status: 'COMPLETED',
                        scheduled_at: new Date().toISOString(), 
                        date: new Date().toISOString().split('T')[0]
                    },
                    {
                        id: 102,
                        description: 'Follow-up Check',
                        value: 0,
                        status: 'PENDING',
                        scheduled_at: new Date(Date.now() + 86400000).toISOString(), 
                        date: new Date(Date.now() + 86400000).toISOString().split('T')[0]
                    }
                ])
            });
        });

        await page.goto('/clients/2');

        // Confirm page loaded
        await expect(page.getByRole('heading', { name: 'Jane Smith' })).toBeVisible();

        await expect(page.getByRole('heading', { name: 'Job History' })).toBeVisible();
        
        // Check for Job Cards
        await expect(page.getByText('AC Repair')).toBeVisible();
        await expect(page.getByText('$150')).toBeVisible();
        
        await expect(page.getByText('Follow-up Check')).toBeVisible();
    });

    test('Empty State & Actions', async ({ page }) => {
        // Mock Customer
        await page.route('**/api/v1/pwa/customers/3', async (route) => {
            await route.fulfill({
                status: 200,
                body: JSON.stringify({ id: 3, name: 'New Client' })
            });
        });

        // Mock Empty Jobs
        await page.route('**/api/v1/pwa/jobs/?customer_id=3', async (route) => {
            await route.fulfill({ status: 200, body: JSON.stringify([]) });
        });

        await page.goto('/clients/3');

        // Check Empty State
        await expect(page.getByText('No job history available')).toBeVisible();

        // Check New Job Action
        await page.getByRole('button', { name: '+ New Job' }).click();
        await expect(page).toHaveURL(/.*\/jobs\/new\?customerId=3/);
        
        // Go back
        await page.goBack();

        // Check Edit Action
        await page.getByRole('button', { name: 'Edit' }).click();
        await expect(page).toHaveURL(/.*\/customers\/3\/edit/);
    });
});
