import { test, expect } from '@playwright/test';

test.describe('Extended Settings & Business Configuration', () => {
    test.beforeEach(async ({ page }) => {
        // Most tests start from the main settings page
        await page.goto('/settings');
        await expect(page).not.toHaveURL(/.*sign-in/);
    });

    test('Dark Mode Toggle', async ({ page }) => {
        const isDarkInitial = await page.evaluate(() => document.documentElement.classList.contains('dark'));
        
        // Find Dark Mode toggle
        const darkModeBtn = page.getByRole('button', { name: /Dark Mode/i });
        await darkModeBtn.click();
        
        // Use toPass to wait for the class to change
        await expect(async () => {
            const isDarkAfter = await page.evaluate(() => document.documentElement.classList.contains('dark'));
            expect(isDarkAfter).not.toBe(isDarkInitial);
        }).toPass();
        
        // Toggle back
        await darkModeBtn.click();
        
        await expect(async () => {
            const isDarkFinal = await page.evaluate(() => document.documentElement.classList.contains('dark'));
            expect(isDarkFinal).toBe(isDarkInitial);
        }).toPass();
    });

    test('Accounting - Tax Rate Update', async ({ page }) => {
        // Mock Settings API
        await page.route('**/api/v1/pwa/settings/workflow', async (route) => {
            if (route.request().method() === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ default_tax_rate: 0.0825 })
                });
            } else if (route.request().method() === 'PATCH') {
                const payload = route.request().postDataJSON();
                expect(payload.default_tax_rate).toBe(0.1);
                await route.fulfill({
                    status: 200,
                    body: JSON.stringify(payload)
                });
            }
        });

        await page.goto('/settings/accounting');
        
        const taxInput = page.getByLabel(/Default Tax Rate/i);
        // Wait for the mock to be applied and value to be ready
        await expect(taxInput).toHaveValue('8.25');
        
        // Use toPass for both filling and verifying to handle race conditions
        await expect(async () => {
            await taxInput.fill('10');
            await expect(taxInput).toHaveValue('10');
        }).toPass();
        
        await page.getByRole('button', { name: /Save Preferences/i }).click();
        
        await expect(page.getByText(/Settings saved successfully/i)).toBeVisible();
    });

    test('Billing - Seat Count & Pricing Calculation', async ({ page }) => {
        // Mock Settings & Billing Prices
        await page.route('**/api/settings', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ seat_count: 1, employee_count: 1 })
            });
        });

        await page.route('**/api/integrations/stripe/prices', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    products: { seat: { unit_amount_decimal: 50.00 } },
                    addons: []
                })
            });
        });

        await page.goto('/settings/billing');
        
        await expect(page.getByText('$50.00')).toBeVisible();
        
        // Increment seats - use the specific button in the counter
        const addBtn = page.locator('div.flex.items-center.gap-4 button').filter({ hasText: 'add' });
        await addBtn.click();
        
        // 2 seats: $50*2 + $20 (management fee as per BillingScreen logic) = $120
        await expect(page.getByText('$120.00')).toBeVisible();
        await expect(page.getByText('+$70.00')).toBeVisible();

        await addBtn.click();
        // 3 seats: $50*3 + $20 = $170
        await expect(page.getByText('$170.00')).toBeVisible();
    });

    test('Google Calendar Integration Status', async ({ page }) => {
        // Mock Connected State
        await page.route('**/api/v1/pwa/user/integrations', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    google_calendar: { connected: true, email: 'test@example.com' }
                })
            });
        });

        await page.goto('/settings');
        await expect(page.getByText('Connected (test@example.com)')).toBeVisible();

        // Mock Disconnected State
        await page.route('**/api/v1/pwa/user/integrations', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    google_calendar: { connected: false }
                })
            });
        });

        await page.reload();
        await expect(page.getByText('Sync your jobs with Google Calendar')).toBeVisible();
    });

    test('Data Management - Import Header Mapping', async ({ page }) => {
        await page.goto('/import-mapping');
        
        await expect(page.getByText('Header Mapping')).toBeVisible();
        await expect(page.getByText('Client Name')).toBeVisible();
        
        // Select a different mapping
        const firstSelect = page.locator('select').first();
        await firstSelect.selectOption('company');
        
        await expect(page.getByText('Uncertain Match')).toBeVisible();
        
        const fourthSelect = page.locator('select').nth(3);
        await fourthSelect.selectOption('tags');
    });

    test('Employee Settings - Payroll Management', async ({ page }) => {
        // Mock Employees & Business Info
        await page.route('**/api/v1/pwa/business/employees', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 1, name: 'John Doe', wage_config: { model_type: 'hourly_per_job', rate_value: 25 } },
                    { id: 2, name: 'Jane Smith', wage_config: { model_type: 'commission', rate_value: 10 } }
                ])
            });
        });

        await page.route('**/api/v1/pwa/business/info', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ seat_count: 5, employee_count: 2, owner_id: 1 })
            });
        });

        await page.route('**/api/v1/pwa/business/employees/*/wage-config', async (route) => {
            await route.fulfill({ status: 200, body: JSON.stringify({}) });
        });

        await page.goto('/settings/employees');
        
        await expect(page.getByText('John Doe (You)')).toBeVisible();
        await expect(page.getByText('Jane Smith')).toBeVisible();

        // Select Jane Smith
        await page.getByText('Jane Smith').click();
        
        // Check wage model - be specific to the button in the config section
        await expect(page.getByRole('button', { name: 'Commission', exact: true })).toHaveClass(/bg-primary/);
        
        // Change to Fixed Daily
        await page.getByRole('button', { name: /Fixed Daily/i }).click();
        await page.getByLabel(/RATE/i).fill('200');
        // Save
        const dialogPromise = page.waitForEvent('dialog');
        await page.getByRole('button', { name: /Save Settings/i }).click();
        const dialog = await dialogPromise;
        expect(dialog.message()).toContain('Settings saved successfully');
        await dialog.dismiss();
    });

    test('Invite Employee Screen', async ({ page }) => {
        // Mock Settings
        await page.route('**/api/v1/pwa/settings/workflow', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ invite_code: 'TESTCODE123', seat_count: 5, employee_count: 2 })
            });
        });

        await page.goto('/settings/invite');
        
        await expect(page.getByText('TESTCODE123')).toBeVisible();
        await expect(page.getByText('3 seats')).toBeVisible(); // 5 - 2 = 3
        
        // Check Copy button
        const copyBtn = page.locator('button').filter({ hasText: 'content_copy' });
        await expect(copyBtn).toBeVisible();
    });

    test('Message Triggers - Preview & Save', async ({ page }) => {
        // Mock Settings
        await page.route('**/api/settings', async (route) => {
            if (route.request().method() === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({
                        marketing_settings: {
                            triggers: { jobBooked: true, onMyWay: true, jobCompleted: false, reviewRequest: true }
                        }
                    })
                });
            } else if (route.request().method() === 'PATCH') {
                await route.fulfill({ status: 200, body: JSON.stringify({}) });
            }
        });

        await page.goto('/settings/automatic-messaging');
        
        await expect(page.getByText('Job Booked')).toBeVisible();

        // Open Preview
        await page.getByRole('button', { name: /Preview/i }).first().click();
        await expect(page.getByText('Preview: Job Booked')).toBeVisible();
        await expect(page.getByText('your appointment is confirmed')).toBeVisible();
        
        // Close Preview
        await page.locator('button').filter({ hasText: 'close' }).click();
        await expect(page.getByText('Preview: Job Booked')).not.toBeVisible();

        // Toggle and Save
        const jobCompletedToggle = page.locator('input[type="checkbox"]').nth(2); // jobCompleted
        await jobCompletedToggle.check({ force: true });
        
        await page.getByRole('button', { name: /Save/i }).click();
        await expect(page.getByRole('button', { name: /Saving.../i })).toBeVisible();
        await expect(page.getByRole('button', { name: /Save/i })).toBeVisible();
    });

    test('Message Triggers - Follow-up Configuration', async ({ page }) => {
        // Mock Settings
        await page.route('**/api/v1/pwa/settings/workflow', async (route) => {
            if (route.request().method() === 'GET') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({
                        marketing_settings: {
                            triggers: { reviewRequest: true }
                        },
                        workflow_review_request_delay_hrs: 2,
                        workflow_review_link: ''
                    })
                });
            } else if (route.request().method() === 'PATCH') {
                await route.fulfill({ status: 200, body: JSON.stringify({}) });
            }
        });

        await page.goto('/settings/automatic-messaging');
        
        const reviewToggle = page.getByTestId('review-request-toggle');
        await reviewToggle.check({ force: true });
        
        const delayInput = page.getByTestId('review-request-delay');
        await expect(delayInput).toBeVisible();
        await delayInput.fill('5');
        
        const linkInput = page.getByTestId('review-request-link');
        await linkInput.fill('https://g.page/herecrm/review');
        
        // Save
        await page.getByRole('button', { name: /Save/i }).click();
    });
});
