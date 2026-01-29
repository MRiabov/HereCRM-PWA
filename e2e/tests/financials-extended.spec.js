import { test, expect } from '@playwright/test';

test.describe('Financials Extended Integration', () => {

    test.beforeEach(async ({ page }) => {
        // Mock other SettingsContext endpoints to prevent hanging/errors
        await page.route('**/api/v1/pwa/business/info', async route => {
            await route.fulfill({ json: { name: 'Test Business' } });
        });
        await page.route('**/api/v1/pwa/business/employees', async route => {
            await route.fulfill({ json: [] });
        });
        await page.route('**/api/v1/pwa/user/integrations', async route => {
            await route.fulfill({ json: { google_calendar: { connected: false } } });
        });
    });

    test.describe('Workflow Feature Toggles', () => {
        test('should hide Invoices and Quotes when disabled in settings', async ({ page }) => {
            // Mock Settings with features disabled
            await page.route('**/api/v1/pwa/settings/workflow', async route => {
                await route.fulfill({ 
                    json: { 
                        workflow_invoicing: 'never',
                        workflow_quoting: 'never' 
                    } 
                });
            });

            // Also mock general settings if needed by context
            await page.route('**/api/v1/pwa/settings', async route => {
                await route.fulfill({ 
                    json: { 
                        workflow_invoicing: 'never',
                        workflow_quoting: 'never' 
                    } 
                });
            });

            await page.goto('/');

            // Verify Menu Items are hidden (Desktop/Mobile Nav)
            // Note: Dashboard is usually default, but we check for absence of links
            await expect(page.locator('a[href="/invoices"]')).not.toBeVisible();
            await expect(page.locator('a[href="/quotes"]')).not.toBeVisible();

            // Verify Direct Access redirects to Dashboard (or doesn't show content)
            // Implementation detail: App.jsx renders DashboardScreen if not allowed
            await page.goto('/invoices');
            // Assuming Dashboard has "Quick Actions" or specific text
            await expect(page.getByText('Quick Actions')).not.toBeVisible();
            // Should NOT see Invoice specific UI
            await expect(page.getByText('Invoices')).not.toBeVisible();
        });

        test('should show Invoices and Quotes when enabled', async ({ page }) => {
            // Mock Settings with features enabled
            await page.route('**/api/v1/pwa/settings/workflow', async route => {
                await route.fulfill({ 
                    json: { 
                        workflow_invoicing: 'manual',
                        workflow_quoting: 'manual' 
                    } 
                });
            });
                        await page.route('**/api/v1/pwa/settings', async route => { 
                            await route.fulfill({ 
                                json: { 
                                    workflow_invoicing: 'manual',
                                    workflow_quoting: 'manual' 
                                } 
                            });
                        });
            
                        await page.goto('/');
            
                        // Verify Menu Items are visible via Quick Actions
                        const quickActionsBtn = page.locator('button').filter({ has: page.locator('.material-icons-round:text-is("add")') });
                        await expect(quickActionsBtn).toBeVisible();
                        await quickActionsBtn.click();
                        
                        // Wait for menu to be fully expanded - QuickActions has animations
                        await page.waitForTimeout(1000); 
                        
                        // Target the action buttons specifically - they are in QuickActions menu
                        await expect(page.locator('button').filter({ hasText: /Invoice/i })).toBeVisible({ timeout: 15000 }); 
                        await expect(page.locator('button').filter({ hasText: /Quote/i })).toBeVisible({ timeout: 15000 });            
            // Verify Direct Access works
            await page.goto('/invoices');
            await expect(page.getByText('Invoices')).toBeVisible(); // Header
            
            await page.goto('/quotes');
            await expect(page.getByText('Quotes')).toBeVisible(); // Header
        });
    });

    test.describe('Quote Creation Flow', () => {
        test.beforeEach(async ({ page }) => {
            // Ensure allowed
            await page.route('**/api/v1/pwa/settings/workflow', async route => {
                await route.fulfill({ json: { workflow_quoting: 'manual' } });
            });
            await page.route('**/api/v1/pwa/settings', async route => {
                await route.fulfill({ json: { workflow_quoting: 'manual', service_catalog: [
                    { id: 1, name: 'Premium Service', price: 99.99, default_price: 99.99 },
                    { id: 2, name: 'Standard Service', price: 49.99, default_price: 49.99 }
                ] } });
            });
        });

        test('should create a new quote with line items', async ({ page }) => {
            // Mock Customer Get (if selecting existing) or just use logic
            // Let's create from scratch with manual entry or pre-selection path
            
            // Mock Customer for search
             await page.route('**/api/v1/pwa/customers?*', async route => {
                await route.fulfill({
                    json: [{ id: 100, name: 'Quote Customer', phone: '555-1234', address: '123 Quote Lane' }]
                });
            });

            // Mock Customer Get by ID (if selected)
            await page.route('**/api/v1/pwa/customers/100', async route => {
                await route.fulfill({
                    json: { id: 100, name: 'Quote Customer', first_name: 'Quote', last_name: 'Customer', phone: '555-1234', street: '123 Quote Lane' }
                });
            });

            // Mock Create Quote
            let createdQuoteData;
            await page.route('**/api/v1/pwa/quotes', async route => {
                if (route.request().method() === 'POST') {
                    createdQuoteData = route.request().postDataJSON();
                    await route.fulfill({ json: { id: 500, ...createdQuoteData } });
                } else {
                     await route.fulfill({ json: [] }); // List
                }
            });

            await page.goto('/quotes/new?customerId=100');

            // 1. Verify Pre-fill
            await expect(page.locator('input[name="firstName"]')).toHaveValue('Quote');
            await expect(page.locator('input[name="lastName"]')).toHaveValue('Customer');
            await expect(page.locator('input[name="propertyAddress"]')).toHaveValue('123 Quote Lane');

            // 2. Fill Quote Info
            await page.fill('input[name="quoteTitle"]', 'Spring Cleaning');
            await page.fill('textarea[name="notes"]', 'Valid for 30 days');

            // 3. Add Line Item
            // First item exists by default
            const descInput1 = page.locator('input[placeholder="Description"]').first();
            await descInput1.fill('Premium Service');
            await descInput1.blur(); // Trigger price lookup
            
            // Wait for price to be auto-filled (might take a moment for catalog lookup)
            await expect(page.locator('input[id^="price-"]').first()).toHaveValue('99.99', { timeout: 15000 });
            
            // Add second item
            // Check if button text is 'Add Line Item' or just icon
            const addLineItemBtn = page.locator('button:has-text("Add Line Item")');
            await addLineItemBtn.click();
            const descInput2 = page.locator('input[placeholder="Description"]').nth(1);
            await descInput2.fill('Custom Work');
            const priceInput2 = page.locator('input[id^="price-"]').nth(1);
            await priceInput2.fill('50');
            const qtyInput2 = page.locator('input[id^="qty-"]').nth(1);
            await qtyInput2.fill('2');

            // 4. Verify Total
            // 99.99 * 1 + 50 * 2 = 199.99
            await expect(page.getByText('$199.99')).toBeVisible();

            // 5. Submit
            await page.click('button:has-text("Create Quote")');

            // 6. Verify API Call
            // Wait for navigation or success
            await expect(page).not.toHaveURL(/\/quotes\/new/);
            
            expect(createdQuoteData).toBeTruthy();
            expect(createdQuoteData.customer_id).toBe(100);
            expect(createdQuoteData.total_amount).toBe(199.99);
            expect(createdQuoteData.items).toHaveLength(2);
            expect(createdQuoteData.items[0].description).toBe('Premium Service');
        });
    });
});
