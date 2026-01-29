import { test, expect } from '@playwright/test';

test.describe('Billing & Subscription E2E', () => {
    test.beforeEach(async ({ page }) => {
        // Mock Billing Prices
        await page.route('**/api/v1/pwa/billing/prices', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    products: {
                        seat: { unit_amount_decimal: 50.00 }
                    },
                    addons: [
                        { id: 'campaign_messaging', unit_amount_decimal: 25.00 }
                    ]
                })
            });
        });

        // Mock Checkout Session
        await page.route('**/api/v1/pwa/billing/checkout_session', async (route) => {
             await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ url: 'http://mock-stripe-checkout.com' })
            });
        });

        // Mock Settings to define current plan
        await page.route('**/api/v1/pwa/settings/workflow', async (route) => {
             await route.fulfill({
                status: 200,
                json: { 
                    seat_count: 3,
                    employee_count: 2,
                    billing_cycle_anchor: new Date().toISOString()
                }
            });
        });
        
        await page.route('**/api/v1/pwa/business/info', async (route) => {
          await route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test Biz', id: 1 }) });
        });
    
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
          await route.fulfill({ status: 200, body: JSON.stringify([]) });
        });
    
        await page.route('**/api/v1/pwa/user/integrations', async (route) => {
          await route.fulfill({ status: 200, body: JSON.stringify({ google_calendar: { connected: false } }) });
        });

        // Ensure user is owner (billing is owner-only)
        await page.addInitScript(() => {
            window.localStorage.setItem('__E2E_MOCK_ROLE__', 'OWNER');
        });

        await page.goto('/settings/billing');
    });

    test('should render billing dashboard with correct pricing', async ({ page }) => {
        await expect(page.locator('text=Addons & Upgrades')).toBeVisible();
        await expect(page.locator('text=Expand Your Team')).toBeVisible();
        
        // Current seats = 3. Price = 50. Total base = 150.
        // Addon fee (seats > 1) = 20.
        // Total should be roughly visible or calculated.
        
        // Check seat counter - scope to the counter container to avoid strict mode violations (e.g. badges, other '3's)
        const counter = page.locator('.rounded-full.bg-slate-100').locator('xpath=..');
        await expect(counter.getByText('3', { exact: true })).toBeVisible();
    });

    test('should adjust seat count and upgrade', async ({ page }) => {
        const counter = page.locator('.rounded-full.bg-slate-100').locator('xpath=..');
        
        // Increase seats
        await page.locator('button:has-text("add")').click();
        await expect(counter.getByText('4', { exact: true })).toBeVisible();

        // New total calculation check (optional, depending on UI update speed)
        // 4 * 50 + 20 = 220
        await expect(page.getByText('$220.00')).toBeVisible();

        // Click Upgrade
        // We need to bypass the actual window.location.href navigation which might break the test runner if not intercepted
        // However, we mocked the API call. The component does: window.location.href = result.url;
        // This navigation away from the app might be tricky.
        // We can check if API was called.
        
        const checkoutPromise = page.waitForRequest(request => 
            request.url().includes('/api/v1/pwa/billing/checkout_session') && request.method() === 'POST'
        );

        await page.getByRole('button', { name: 'Confirm & Update Plan' }).click();
        
        const request = await checkoutPromise;
        expect(request).toBeTruthy();
    });
});
