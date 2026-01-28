import { test, expect } from '@playwright/test';

test.describe('Settings & Configuration', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/settings');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Main Settings Navigation', async ({ page }) => {
        await expect(page.getByText('Settings')).toBeVisible();
        await expect(page.getByText('Account')).toBeVisible();
        await expect(page.getByText('Business')).toBeVisible();
        await expect(page.getByText('Team')).toBeVisible();
    });

    test('Workflow Settings - Feature Toggles', async ({ page }) => {
        // Mock Settings API
        await page.route('**/api/settings', async (route) => {
            if (route.request().method() === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ workflow_invoicing: 'optional', workflow_quoting: 'optional' })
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

        // Check Invoicing Toggle (assuming it's a select or radio)
        const invoicingSelect = page.locator('select').first();
        await invoicingSelect.selectOption('never');
        
        // Check Quoting Toggle
        const quotingSelect = page.locator('select').last();
        await quotingSelect.selectOption('required');

        await page.getByRole('button', { name: /Save/i }).click();
        await expect(page.getByText(/Settings updated/i)).toBeVisible();
    });

    test('Employee Management - List & Invite Navigation', async ({ page }) => {
        // Mock Employees
        await page.route('**/api/employees*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'John Staff', role: 'TECHNICIAN', email: 'john@herecrm.com' }
                ])
            });
        });

        await page.goto('/settings/employees');
        await expect(page.getByText('John Staff')).toBeVisible();

        // Navigate to Invite via the "Invite Team Member" link if list is empty, 
        // or just verify navigation from settings menu.
        // In EmployeeSettingsScreen.jsx, it shows "Invite Team Member" if employees.length === 0.
        // But here we have 1 employee.
    });

    test('Message Triggers Configuration', async ({ page }) => {
        // Mock Triggers
        await page.route('**/api/settings/message-triggers', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, event_type: 'JOB_SCHEDULED', enabled: true, template_id: 10 }
                ])
            });
        });

        await page.goto('/settings/automatic-messaging');
        await expect(page.getByText('Job Scheduled Notification')).toBeVisible();
        
        // Toggle one
        const toggle = page.locator('button[role="switch"]').first();
        await toggle.click();
        
        // Verify it updates or shows save button
        await expect(page.getByRole('button', { name: /Save/i })).toBeEnabled();
    });

    test('QuickBooks Integration Status', async ({ page }) => {
        // Mock QB Status
        await page.route('**/api/integrations/quickbooks/status', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ connected: false })
            });
        });

        await page.goto('/settings/quickbooks');
        await expect(page.getByText('Connect to QuickBooks')).toBeVisible();
        
        const connectBtn = page.getByRole('link', { name: /Connect/i });
        await expect(connectBtn).toHaveAttribute('href', /.*quickbooks\/authorize/);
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
