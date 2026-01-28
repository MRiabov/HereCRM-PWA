import { test, expect } from '@playwright/test';

test.describe('Expenses & Ledger', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Ledger Overview', async ({ page }) => {
        // Mock Ledger Data
        await page.route('**/api/ledger*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    transactions: [
                        { id: 1, type: 'INCOME', amount: 500, description: 'Invoice #101', date: '2024-03-20' },
                        { id: 2, type: 'EXPENSE', amount: 50, description: 'Fuel', date: '2024-03-21' }
                    ],
                    summary: { total_income: 500, total_expense: 50, net_profit: 450 }
                })
            });
        });

        await page.goto('/ledger');
        
        await expect(page.getByText('Financial Ledger')).toBeVisible();
        await expect(page.getByText('Invoice #101')).toBeVisible();
        await expect(page.getByText('Fuel')).toBeVisible();
        await expect(page.getByText('$450.00')).toBeVisible(); // Net profit
    });

    test('Log New Expense', async ({ page }) => {
        // Mock Expense Creation
        await page.route('**/api/expenses', async (route) => {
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

        // Redirect to ledger or dashboard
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
