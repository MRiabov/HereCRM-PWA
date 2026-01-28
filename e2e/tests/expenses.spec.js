import { test, expect } from '@playwright/test';

test.describe('Expenses & Ledger', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Ledger Overview', async ({ page }) => {
        // Ledger doesn't have a dedicated API in api.js, it might use listExpenses
        await page.route('**/api/v1/pwa/expenses/', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, amount: 50, description: 'Fuel', date: '2024-03-21', category: 'Travel' }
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
                expect(payload.amount).toBe(25.50);
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 88, ...payload })
                });
            }
        });

        await page.goto('/expenses/new');

        await page.getByLabel(/Amount/i).fill('25.50');
        await page.getByLabel(/Description/i).fill('Lunch');
        await page.getByLabel(/Category/i).fill('Meals');
        
        await page.getByRole('button', { name: /Log Expense/i }).click();

        await page.waitForURL(/\/ledger|\/$/);
    });

    test('Expense Categorization', async ({ page }) => {
        await page.goto('/expenses/new');
        
        // Check if there are category chips or a select
        const categorySelect = page.getByLabel(/Category/i);
        await categorySelect.fill('Supplies');
        
        // Assuming there might be a date picker
        const dateInput = page.getByLabel(/Date/i);
        if (await dateInput.isVisible()) {
             await dateInput.fill('2024-03-25');
        }

        await page.getByRole('button', { name: /Log Expense/i }).click();
    });
});
