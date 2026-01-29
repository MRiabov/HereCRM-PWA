
import { test, expect } from '@playwright/test';

test.describe('Client Profile & History (Integration)', () => {
    let customerId;
    let customerName = 'Integration Test Client';
    
    test.beforeEach(async ({ page }) => {
        // Create a unique customer for each test to ensure isolation
        const uniqueSuffix = Date.now().toString();
        
        const custResponse = await page.request.post('/api/v1/pwa/customers', {
            data: {
                first_name: 'Test',
                last_name: `Client ${uniqueSuffix}`,
                email: `test${uniqueSuffix}@example.com`,
                phone: '5550100',
                street: '123 Integration St',
                city: 'Test City',
                pipeline_stage: 'NEW_LEAD'
            }
        });
        
        if (!custResponse.ok()) {
            console.error('Customer Creation Failed:', await custResponse.status(), await custResponse.text());
        }
        expect(custResponse.ok()).toBeTruthy();
        const customer = await custResponse.json();
        customerId = customer.id;
        customerName = `${customer.first_name} ${customer.last_name}`;

        // Create some jobs for this customer
        const job1Response = await page.request.post('/api/v1/pwa/jobs', {
            data: {
                customer_id: customerId,
                description: 'Integration Job 1',
                status: 'COMPLETED',
                scheduled_at: new Date().toISOString(), // Changed from scheduled_start_time to scheduled_at per JobSchema
                scheduled_end_time: new Date(Date.now() + 3600000).toISOString(),
                value: 150.0 // Added value
            }
        });
        expect(job1Response.ok()).toBeTruthy();
    });

    test('Profile Loading & Details', async ({ page }) => {
        await page.goto(`/clients/${customerId}`);
        
        // Verify Name
        await expect(page.getByRole('heading', { name: customerName })).toBeVisible();
        
        // Verify Address
        await expect(page.getByText('123 Integration St').first()).toBeVisible();
        
        // Verify Pipeline Stage
        // Pipeline stage might be formatted (e.g. Lead -> LEAD or Lead)
        await expect(page.getByText(/NEW_LEAD|New Lead/i)).toBeVisible(); // Updated text expectation
        
        // Verify Actions
        await expect(page.getByRole('button', { name: 'call' }).first()).toBeVisible();
    });

    test('Job History List', async ({ page }) => {
        await page.goto(`/clients/${customerId}`);
        
        // Verify Job History Header
        await expect(page.getByRole('heading', { name: 'Job History' })).toBeVisible();
        
        // Verify Job Card
        await expect(page.getByText('Integration Job 1')).toBeVisible();
        // Check for status color or text if possible, but basic visibility is good
    });

    test('Empty State & Actions', async ({ page, request }) => {
        // Create a new empty customer
        const uniqueSuffix = Date.now().toString() + '_empty';
        const custResponse = await page.request.post('/api/v1/pwa/customers', {
            data: {
                first_name: 'Empty',
                last_name: `Stats ${uniqueSuffix}`,
                phone: '5550199'
            }
        });
        const emptyCustomer = await custResponse.json();
        const emptyId = emptyCustomer.id;

        await page.goto(`/clients/${emptyId}`);
        
        // Verify No Jobs
        await expect(page.getByText('No job history available')).toBeVisible();
        
        // Verify New Job Button
        const newJobBtn = page.getByRole('button', { name: '+ New Job' });
        await expect(newJobBtn).toBeVisible();
        
        await newJobBtn.click();
        
        // Verify Navigation
        await expect(page).toHaveURL(new RegExp(`/jobs/new\\?customerId=${emptyId}`));
    });

});
