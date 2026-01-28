import { test, expect } from '@playwright/test';

test.describe('Settings & Configuration', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/settings');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Main Settings Navigation', async ({ page }) => {
        await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
        await expect(page.getByText('Account', { exact: true })).toBeVisible();
        await expect(page.getByText('Business', { exact: true })).toBeVisible();
        await expect(page.getByText('Team', { exact: true })).toBeVisible();
    });

    test('Workflow Settings - Feature Toggles', async ({ page }) => {
        // Mock Settings API
        await page.route('**/api/settings', async (route) => {
            if (route.request().method() === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ workflow_invoicing: 'manual', workflow_quoting: 'manual' })
                });
            } else if (route.request().method() === 'PATCH') {
                const payload = route.request().postDataJSON();
                await route.fulfill({
                    status: 200,
                    body: JSON.stringify(payload)
                });
            }
        });

        await page.goto('/settings/workflow');
        
        await expect(page.getByText('Workflow Settings')).toBeVisible();

        // Check Invoicing Toggle (using the buttons)
        await page.getByRole('button', { name: /Never/i }).first().click();
        
        // Check Quoting Toggle
        await page.getByRole('button', { name: /Automatic/i }).last().click();

        await page.getByRole('button', { name: /Save/i }).click();
        await expect(page.getByText(/Settings saved successfully/i)).toBeVisible();
    });

    test('Employee Management - List & Invite', async ({ page }) => {
        // Mock Employees
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, first_name: 'John', last_name: 'Staff', role: 'TECHNICIAN', email: 'john@herecrm.com' }
                ])
            });
        });

        await page.goto('/settings/employees');
        await expect(page.getByText('John Staff', { exact: false })).toBeVisible();
    });

    test('QuickBooks Integration Status', async ({ page }) => {
        // Mock QB Status - it uses general integrations status
        await page.route('**/api/v1/pwa/user/integrations', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ quickbooks_connected: false })
            });
        });

        await page.goto('/settings/quickbooks');
        await expect(page.getByText('Connect to QuickBooks', { exact: false })).toBeVisible();
    });

    test('Data Management - Exports', async ({ page }) => {
        await page.goto('/settings/data-management');
        await expect(page.getByText('Export Data')).toBeVisible();
        
        const exportBtn = page.getByRole('button', { name: /Export All/i });
        await expect(exportBtn).toBeVisible();
        
        // Mock Export Trigger
        await page.route('**/api/data/export', async (route) => {
            await route.fulfill({ status: 200, body: JSON.stringify({ message: 'Export started' }) });
        });

        await exportBtn.click();
        await expect(page.getByText(/Export started/i)).toBeVisible();
    });
});
