import { test, expect } from '@playwright/test';

test.describe('Expenses & Ledger', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Ledger Overview', async ({ page }) => {
        // Mock Expenses as transactions
        await page.route('**/api/v1/pwa/expenses/?*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, amount: 50.0, description: 'Fuel', category: 'Travel', created_at: new Date().toISOString() }
                ])
            });
        });

        await page.goto('/ledger');
        
        await expect(page.getByText('Ledger', { exact: false })).toBeVisible();
        await expect(page.getByText('Fuel')).toBeVisible();
    });

    test('Log New Expense', async ({ page }) => {
        // Mock Expense Creation
        await page.route('**/api/v1/pwa/expenses/', async (route) => {
            if (route.request().method() === 'POST') {
                const payload = route.request().postDataJSON();
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 88, ...payload, created_at: new Date().toISOString() })
                });
            }
        });

        // Mock Jobs (for the dropdown)
        await page.route('**/api/v1/pwa/jobs/?*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([{ jobs: [] }])
            });
        });

        await page.goto('/expenses/new');
        await page.waitForSelector('text=Log Expense');

        await page.locator('input[name="amount"]').fill('25.50');
        await page.locator('input[name="vendor"]').fill('Lunch Vendor');
        await page.locator('textarea[name="notes"]').fill('Lunch');
        
        await page.getByText('Fuel', { exact: true }).click();
        
        await page.getByRole('button', { name: /Save Expense/i }).click();

        await page.waitForURL(/\/ledger|\/$/);
    });
});