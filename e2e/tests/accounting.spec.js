import { test, expect } from '@playwright/test';

test.describe('Accounting & Quotes', () => {
    test.beforeEach(async ({ page }) => {
        // Mock default workflow settings to ensure quoting is enabled
        await page.route('**/api/v1/pwa/settings/workflow', async (route) => {
            const method = route.request().method();
            if (method === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ 
                        default_tax_rate: 0.085, 
                        quickbooks_connected: false,
                        workflow_quoting: 'manual',
                        workflow_invoicing: 'manual'
                    })
                });
            } else if (method === 'PATCH') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ success: true })
                });
            } else {
                await route.continue();
            }
        });

        // Add a catch-all for any other settings queries
        await page.route('**/api/v1/pwa/settings*', async route => {
            if (route.request().method() === 'GET') {
                await route.fulfill({
                    json: { 
                        default_tax_rate: 0.085, 
                        quickbooks_connected: false,
                        workflow_quoting: 'manual',
                        workflow_invoicing: 'manual'
                    }
                });
            } else {
                await route.continue();
            }
        });

        // Mock other SettingsContext endpoints
        await page.route('**/api/v1/pwa/business/info', async route => {
            await route.fulfill({ json: { name: 'Test Business' } });
        });
        await page.route('**/api/v1/pwa/business/employees', async route => {
            await route.fulfill({ json: [] });
        });
        await page.route('**/api/v1/pwa/user/integrations', async route => {
            await route.fulfill({ json: { google_calendar: { connected: false } } });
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
        // Mock Customer Search & Creation
        await page.route(/\/customers\//, async (route) => {
             if (route.request().method() === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify([{ id: 1, name: 'John Doe' }])
                });
             } else if (route.request().method() === 'POST') {
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 100 })
                });
             }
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

        // Mock Services (Catalog)
        await page.route(/\/services\//, async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([{ id: 1, name: 'Test Service', default_price: 100.0 }])
            });
        });

        // First go to a stable page
        await page.goto('/schedule');
        await page.waitForLoadState('networkidle');
        
        // Then go to new quote
        await page.goto('/quotes/new');
        
        // Wait for the form to be ready
        await expect(page.getByRole('heading', { name: 'New Quote' })).toBeVisible();

        // Submit without filling - should fail validation
        await page.getByRole('button', { name: /Create Quote/i }).click();

        // Expect validation errors
        await expect(page.getByText('Please fix the errors below to continue.')).toBeVisible();
        await expect(page.getByText('Client name required')).toBeVisible();
        await expect(page.getByText('Please enter a valid address')).toBeVisible();

        // Fill Customer Info
        await page.getByPlaceholder('First name').fill('John');
        await page.getByPlaceholder('Last name').fill('Doe');
        
        // AddressAutocomplete input
        const addressInput = page.locator('.geoapify-autocomplete-input');
        await addressInput.fill('123 Test St');

        // Fill line item
        const descriptionInput = page.getByPlaceholder(/Description/i).first();
        await descriptionInput.fill('Test Service');
        
        // Unit Price selector - it has an ID starting with price-
        const priceInput = page.locator('input[id^="price-"]').first();
        await priceInput.fill('100');

        await page.getByRole('button', { name: /Create Quote/i }).click();

        // Wait for redirection back
        await page.waitForURL(/.*(quotes|schedule|\/)$/);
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
