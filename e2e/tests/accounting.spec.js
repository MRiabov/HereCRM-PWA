import { test, expect } from '@playwright/test';

test.describe('Accounting & Quotes', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Accounting Settings - Taxes & Payments', async ({ page }) => {
        // Mock Accounting Settings
        await page.route('**/api/settings/accounting', async (route) => {
            if (route.request().method() === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ 
                        tax_rate: 8.5, 
                        currency: 'USD',
                        payment_terms: 'net30',
                        online_payments_enabled: true
                    })
                });
            } else if (route.request().method() === 'PATCH') {
                await route.fulfill({ status: 200, body: JSON.stringify(route.request().postDataJSON()) });
            }
        });

        await page.goto('/settings/accounting');
        
        await expect(page.getByText('Accounting Settings')).toBeVisible();
        await expect(page.getByLabel(/Tax Rate/i)).toHaveValue('8.5');
        
        await page.getByLabel(/Tax Rate/i).fill('9.0');
        await page.getByRole('button', { name: /Save/i }).click();
        
        await expect(page.getByText(/Settings updated/i)).toBeVisible();
    });

    test('Create New Quote - Line Items', async ({ page }) => {
        // Mock Customer Search
        await page.route('**/api/customers?search=John', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([{ id: 1, name: 'John Doe' }])
            });
        });

        // Mock Quote Creation
        await page.route('**/api/quotes', async (route) => {
             if (route.request().method() === 'POST') {
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 700 })
                });
             }
        });

        await page.goto('/quotes/new');

        // Select Customer
        const customerInput = page.getByPlaceholder(/search.*customer/i);
        await customerInput.fill('John');
        await page.getByText('John Doe').click();

        // Add Line Item (assuming there's a button or empty row)
        // If there is an "Add Item" button
        const addItemBtn = page.getByRole('button', { name: /Add Item/i });
        if (await addItemBtn.isVisible()) {
            await addItemBtn.click();
        }

        // Fill line item
        // Assuming fields are labeled or accessible by role
        const descriptionInput = page.getByPlaceholder(/Description/i).first();
        await descriptionInput.fill('Test Service');
        
        const priceInput = page.getByPlaceholder(/Price/i).first();
        await priceInput.fill('100');

        await page.getByRole('button', { name: /Create Quote/i }).click();

        await page.waitForURL(/\/quotes$/);
    });

    test('Import Header Mapping', async ({ page }) => {
        await page.goto('/import-mapping');
        
        await expect(page.getByText('Header Mapping')).toBeVisible();
        await expect(page.getByText('Verify AI suggestions')).toBeVisible();

        // Check if mappings are visible
        await expect(page.getByText('Client Name')).toBeVisible();
        await expect(page.getByText('Phone #')).toBeVisible();

        // Change a mapping
        const select = page.locator('select').first();
        await select.selectOption('company');
        
        // Start import
        await page.getByRole('button', { name: /Start Atomic Import/i }).click();
        
        // It shows an alert in code, Playwright handles it
        // page.on('dialog', dialog => dialog.dismiss());
    });
});
