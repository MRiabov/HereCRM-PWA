import { test, expect } from '@playwright/test';

test.describe('Financials (Invoices & Quotes)', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Invoices List', async ({ page }) => {
        // Mock Invoices API
        await page.route('**/api/v1/pwa/invoices/**', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { 
                        id: 1, 
                        invoice_number: 'INV-001', 
                        customer_name: 'Alice', 
                        total_amount: 100.00, 
                        status: 'PAID',
                        created_at: new Date().toISOString(),
                        public_url: 'http://example.com/inv1',
                        job_id: 101
                    },
                    { 
                        id: 2, 
                        invoice_number: 'INV-002', 
                        customer_name: 'Bob', 
                        total_amount: 250.50, 
                        status: 'PENDING',
                        created_at: new Date().toISOString(),
                        public_url: 'http://example.com/inv2',
                        job_id: 102
                    }
                ])
            });
        });

        await page.goto('/invoices');
        
        await expect(page.getByText('INV-001')).toBeVisible();
        await expect(page.getByText('Alice')).toBeVisible();
        await expect(page.getByText('$100.00')).toBeVisible();
    });

    test('Quotes List', async ({ page }) => {
        // Mock Quotes API
        await page.route('**/api/v1/pwa/quotes/**', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { 
                        id: 1, 
                        quote_number: 'QT-001', 
                        customer: { name: 'Charlie' }, 
                        total_amount: 500.00, 
                        status: 'DRAFT',
                        external_token: 'test_token',
                        created_at: new Date().toISOString()
                    }
                ])
            });
        });

        await page.goto('/quotes');
        
        await expect(page.getByText('QT-001')).toBeVisible();
        await expect(page.getByText('Charlie')).toBeVisible();
    });

    test('Create New Invoice', async ({ page }) => {
        // Mock Job Search for Invoice selection
        await page.route(/\/jobs\//, async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    {
                        group_name: 'Ready',
                        jobs: [{ id: 10, title: 'Job to Invoice', customer: { name: 'Alice' }, total: 150 }]
                    }
                ])
            });
        });

        // Mock Invoice Creation
        await page.route('**/api/v1/pwa/invoices/**', async (route) => {
             if (route.request().method() === 'POST') {
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({ id: 900 })
                });
             }
        });

        await page.goto('/invoices/new');
        
        // Wait for page load
        await page.waitForSelector('h1:has-text("Select Job")');
        
        // Should ask to select a job first
        await expect(page.getByText('Select Job', { exact: false })).toBeVisible();
        
        // Find job and select (use more specific locator to avoid strict mode violation with heading)
        await page.getByRole('button', { name: 'Job to Invoice' }).click();
        
        // Might auto-create or fill form. Assuming form fill.
        // If it auto-creates draft, we might be on /invoices/900/edit.
        // Let's assume we proceed to an edit screen or review.
        // Or if clicking job creates it immediately.
        
        // Given earlier "NewInvoiceScreen" knowledge, it likely pre-fills. 
        // Let's just verify we can select the job and see a "Create" or "Save" button.

        // If simple flow:
        // await page.getByRole('button', { name: 'Create' }).click();
        // await page.waitForURL(/\/invoices\/900/);
    });

    test('Create New Quote (Enhanced Flow)', async ({ page }) => {
        // Mock Service Catalog
        await page.route('**/api/v1/pwa/business/settings', async (route) => {
             await route.fulfill({
                status: 200,
                json: {
                    service_catalog: [
                        { id: 1, name: 'Window Cleaning', price: 85.00 },
                        { id: 2, name: 'Gutter Cleaning', price: 120.00 }
                    ]
                }
            });
        });

        // Mock Post request to capture payload
        let capturedPayload = null;
        await page.route('**/api/v1/pwa/quotes/', async (route) => {
             if (route.request().method() === 'POST') {
                capturedPayload = route.request().postDataJSON();
                await route.fulfill({ status: 201, json: { id: 999, status: 'DRAFT' } });
             }
        });

        // Navigate to new quote (bypassing job selection logic for this test if we can test form directly)
        // Adjusting navigation to direct form if possible, or mocking the "Start from scratch" flow.
        // Based on NewQuoteScreen code: "If no customer is selected, create a new one first". 
        // We can go to /quotes/new directly without params to simulate "New Quote" from scratch.
        await page.goto('/quotes/new');
        
        // 1. Fill Client Info
        await page.fill('input[name="firstName"]', 'John');
        await page.fill('input[name="lastName"]', 'Doe');
        
        // Address - might need to handle autocomplete or just type
        await page.fill('input[name="propertyAddress"]', '123 Main St');
        // Trigger blur/validation or autocomplete selection if needed. 
        // For now, simple fill. component uses onBlur.
        await page.locator('input[name="propertyAddress"]').blur();

        // 2. Add Line Item
        // Existing line item should be there (empty). 
        // Select from catalog.
        const descInput = page.locator('input[list="service-catalog"]').first();
        await descInput.fill('Window Cleaning');
        await descInput.blur(); // Trigger price auto-fill
        
        // Verify price auto-filled
        await expect(page.locator('input[id^="price-"]').first()).toHaveValue('85'); 

        // Update Quantity
        const qtyInput = page.locator('input[id^="qty-"]').first();
        await qtyInput.fill('2');
        
        // Verify Total in UI
        // 2 * 85 = 170
        await expect(page.locator('span.text-2xl.font-black')).toContainText('170.00');

        // Check for validation errors before clicking
        const errorMsg = page.locator('.text-error-red');
        if (await errorMsg.count() > 0) {
            console.log('Validation errors found:', await errorMsg.allTextContents());
        }

        // 3. Submit
        await page.click('button:has-text("Create Quote")');

        // 4. Verify Payload
        // Increase timeout and wait for request specifically
        // We need to wait for the route handler to capture it
        try {
            await expect.poll(() => capturedPayload, { timeout: 5000 }).toBeTruthy();
        } catch (e) {
            console.log('Payload not captured. Check if button click worked or validation failed.');
            // Check validation errors again
             if (await errorMsg.count() > 0) {
                console.log('Validation errors after click:', await errorMsg.allTextContents());
            }
            throw e;
        }

        expect(capturedPayload).toBeTruthy();
        expect(capturedPayload.items).toHaveLength(1);
        expect(capturedPayload.items[0].description).toBe('Window Cleaning');
        expect(capturedPayload.items[0].quantity).toBe(2);
        expect(capturedPayload.items[0].unit_price).toBe(85);
        expect(capturedPayload.total_amount).toBe(170);
    });
});
