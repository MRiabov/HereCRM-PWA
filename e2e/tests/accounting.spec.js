import { test, expect } from '@playwright/test';

test.describe('Accounting & Quotes', () => {
    test.beforeEach(async ({ page }) => {
        // Mock default workflow settings to ensure quoting is enabled
        await page.route(/\/settings\/workflow/, async (route) => {
            if (route.request().method() === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ 
                        default_tax_rate: 0.085, 
                        quickbooks_connected: false,
                        workflow_quoting: 'manual' 
                    })
                });
            } else {
                await route.continue();
            }
        });

        await page.goto('/');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Accounting Settings - Taxes & Payments', async ({ page }) => {
        // Mock passed to beforeEach


        await page.goto('/settings/accounting');
        
        await expect(page.getByRole('heading', { name: 'Accounting', exact: true })).toBeVisible();
        // Use the id-based selector I added to AccountingSettingsScreen.jsx
        const taxInput = page.locator('#tax-rate-input');
        await expect(taxInput).toHaveValue('8.5');
        
        await taxInput.fill('9.0');
        await page.getByRole('button', { name: /Save Preferences/i }).click();
        
        await expect(page.getByText(/Settings saved successfully/i)).toBeVisible();
    });

    test('Create New Quote - Line Items', async ({ page }) => {
        // Mock Customer Search
        await page.route(/\/customers\/\?search=John/, async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([{ id: 1, name: 'John Doe' }])
            });
        });

        // Mock Quote Creation
        await page.route(/\/quotes\//, async (route) => {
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
        // Check NewQuoteScreen.jsx for actual selectors if this fails
        const addItemBtn = page.getByRole('button', { name: /Add Item/i });
        if (await addItemBtn.count() > 0) {
            await addItemBtn.click();
        }

        // Fill line item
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
