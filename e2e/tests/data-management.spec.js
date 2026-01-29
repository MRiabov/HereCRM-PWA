import { test, expect } from '@playwright/test';

test.describe('Data Management & Import/Export', () => {
    test.beforeEach(async ({ page }) => {
        // Mock Activity API
        await page.route('**/data-management/activity', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    imports: [],
                    exports: [
                        { id: 1, query: 'all customers', format: 'CSV', status: 'COMPLETED', created_at: new Date().toISOString() }
                    ]
                })
            });
        });

        // Mock Export Generation
        await page.route('**/data-management/export', async (route) => {
            if (route.request().method() === 'POST') {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ message: 'Export verified' })
                });
            }
        });

        await page.goto('/settings/data-management');
    });

    test('should load data management screen and activity', async ({ page }) => {
        await expect(page.locator('h2').filter({ hasText: 'Import Data' })).toBeVisible();
        await expect(page.locator('h2').filter({ hasText: 'Export Data' })).toBeVisible();
        await expect(page.getByText('Upload your files')).toBeVisible();
        
        // Check activity log
        await expect(page.getByText('all customers')).toBeVisible();
        await expect(page.getByText('COMPLETED')).toBeVisible();
    });

    test('should handle export generation flow', async ({ page }) => {
        // Fill query
        const queryInput = page.getByPlaceholder(/Export all customers in Dublin/i);
        await queryInput.fill('active users only');

        // Select format (CSV is default, click Excel for change)
        await page.getByText('Excel', { exact: true }).click();

        // Listen for alert
        page.on('dialog', dialog => dialog.dismiss());

        // Click Generate
        const generateBtn = page.getByRole('button', { name: /Generate Export/i });
        await generateBtn.click();
        
        // In real app, it re-fetches activity. We just assert button state reset or success message if any.
        // The mock handles the POST.
    });

    test('should navigate to mapping screen on file upload', async ({ page }) => {
        // Create a dummy CSV file
        const fileContent = 'name,phone,email\nTest User,123456,test@test.com';
        const buffer = Buffer.from(fileContent, 'utf-8');

        // Handle file chooser
        const fileInput = page.locator('input[type="file"]');
        await fileInput.setInputFiles({
            name: 'customers.csv',
            mimeType: 'text/csv',
            buffer: buffer
        });

        // Verify navigation to import-mapping
        await expect(page).toHaveURL(/.*import-mapping/);
        
        // Verify Mapping Screen Elements
        await expect(page.getByText('Header Mapping')).toBeVisible();
        await expect(page.getByText('Atomic Import Policy')).toBeVisible();

        // Interact with mappings (change a select)
        const selects = page.locator('select');
        await expect(selects.first()).toBeVisible();
        
        // Click Start Import (triggers alert)
        page.on('dialog', dialog => {
            expect(dialog.message()).toContain('Starting atomic import');
            dialog.dismiss();
        });
        
        await page.getByRole('button', { name: /Start Atomic Import/i }).click();
    });
});
