import { test, expect } from '@playwright/test';

test.describe('Customer Requests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Requests List & Details', async ({ page }) => {
        // Mock Requests API
        await page.route('**/api/requests*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, customer: { name: 'Alice' }, status: 'new', description: 'Leaking pipe', created_at: '2024-03-25' },
                    { id: 2, customer: { name: 'Bob' }, status: 'converted', description: 'AC Install', created_at: '2024-03-24' }
                ])
            });
        });

        await page.goto('/requests');
        
        await expect(page.getByText('Service Requests')).toBeVisible();
        await expect(page.getByText('Leaking pipe')).toBeVisible();
        await expect(page.getByText('Alice')).toBeVisible();
        await expect(page.getByText('New', { exact: true })).toBeVisible();
    });

    test('Create New Request', async ({ page }) => {
        // Mock Request Creation
        await page.route('**/api/requests', async (route) => {
            if (route.request().method() === 'POST') {
                const payload = route.request().postDataJSON();
                expect(payload.description).toBe('Test Request');
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 500, ...payload })
                });
            }
        });

        // Mock Customer Search
        await page.route('**/api/customers?search=Alice', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([{ id: 1, name: 'Alice Smith' }])
            });
        });

        await page.goto('/requests/new');

        // Select Customer
        const customerInput = page.getByPlaceholder(/search.*customer/i);
        await customerInput.fill('Alice');
        await page.getByText('Alice Smith').click();

        // Fill details
        await page.getByLabel(/Description/i).fill('Test Request');
        
        await page.getByRole('button', { name: /Create Request/i }).click();

        await page.waitForURL(/\/requests$/);
    });

    test('Convert Request to Job', async ({ page }) => {
        // Mock Request Details
        await page.route('**/api/requests/1', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ id: 1, customer_id: 10, customer: { name: 'Alice' }, description: 'Leaking pipe' })
            });
        });

        // Mock Conversion
        await page.route('**/api/requests/1/convert', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ job_id: 101 })
            });
        });

        await page.goto('/requests');
        // Click on request to see details/actions (assuming it's in a list or has a direct convert button)
        // If it's a list with action buttons:
        const convertBtn = page.getByRole('button', { name: /Convert/i }).first();
        await convertBtn.click();
        
        // Should redirect to the new job
        await page.waitForURL(/\/jobs\/101/);
    });
});
