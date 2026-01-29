import { test, expect } from '@playwright/test';

test.describe('Client Profile & History (Integration)', () => {
    let customerId;
    let customerName = 'Integration Test Client';
    
    test.beforeEach(async ({ page, request }) => {
        // 1. Get testing token from storageState
        const token = process.env.E2E_CLERK_TESTING_TOKEN; // Fallback
        
        // Wait for page to load so we can extract token if not in env
        await page.goto('/schedule');
        const sessionToken = await page.evaluate(async () => {
            if (window.Clerk?.session) {
                return await window.Clerk.session.getToken();
            }
            return null;
        });

        const authHeaders = sessionToken ? { 'Authorization': `Bearer ${sessionToken}` } : {};

        // Clear backend errors before each test to ensure isolation
        try {
            await request.delete('/api/v1/pwa/dev/errors', { headers: authHeaders });
        } catch (e) {
            console.warn('Failed to clear dev errors:', e.message);
        }

        // Create a unique customer for each test to ensure isolation
        const uniqueSuffix = Date.now().toString();
        
        // Use request directly with base URL from config
        const custResponse = await request.post('/api/v1/pwa/customers', {
            data: {
                first_name: 'Test',
                last_name: `Client ${uniqueSuffix}`,
                email: `test${uniqueSuffix}@example.com`,
                phone: '5550100',
                street: '123 Integration St',
                city: 'Test City',
                pipeline_stage: 'NEW_LEAD'
            },
            headers: authHeaders
        });
        
        if (!custResponse.ok()) {
            console.error('Customer Creation Failed:', await custResponse.status(), await custResponse.text());
        }
        expect(custResponse.ok()).toBeTruthy();
        const customer = await custResponse.json();
        customerId = customer.id;
        customerName = `${customer.first_name} ${customer.last_name}`;

        // Create some jobs for this customer
        const job1Response = await request.post('/api/v1/pwa/jobs', {
            data: {
                customer_id: customerId,
                description: 'Integration Job 1',
                status: 'COMPLETED',
                scheduled_at: new Date().toISOString(),
                scheduled_end_time: new Date(Date.now() + 3600000).toISOString(),
                value: 150.0
            },
            headers: authHeaders
        });
        
        if (!job1Response.ok()) {
            console.error('Job Creation Failed:', await job1Response.status(), await job1Response.text());
        }
        expect(job1Response.ok()).toBeTruthy();
    });

    test.afterEach(async ({ page, request }) => {
        // Use authenticated request for errors check
        const sessionToken = await page.evaluate(async () => {
            return window.Clerk?.session ? await window.Clerk.session.getToken() : null;
        });
        const authHeaders = sessionToken ? { 'Authorization': `Bearer ${sessionToken}` } : {};

        const response = await request.get('/api/v1/pwa/dev/errors', { headers: authHeaders });
        if (response.ok()) {
            const { errors } = await response.json();
            if (errors && errors.length > 0) {
                throw new Error(`Backend errors detected during test: \n${errors.join('\n')}`);
            }
        }
    });

    test('Profile Loading & Details', async ({ page }) => {
        console.log(`[TEST] Navigating to /clients/${customerId} for customer ${customerName}`);
        await page.goto(`/clients/${customerId}`);
        console.log(`[TEST] Current URL: ${page.url()}`);
        
        // Verify Name
        await expect(page.getByRole('heading', { name: customerName })).toBeVisible({ timeout: 10000 });
        
        // Verify Address
        await expect(page.getByText('123 Integration St').first()).toBeVisible();
        
        // Verify Pipeline Stage
        await expect(page.getByText(/NEW_LEAD|New Lead/i)).toBeVisible();
        
        // Verify Actions
        await expect(page.getByRole('button', { name: 'call' }).first()).toBeVisible();
    });

    test('Job History List', async ({ page }) => {
        await page.goto(`/clients/${customerId}`);
        
        // Verify Job History Header
        await expect(page.getByRole('heading', { name: 'Job History' })).toBeVisible();
        
        // Verify Job Card
        await expect(page.getByText('Integration Job 1')).toBeVisible();
    });

    test('Empty State & Actions', async ({ page, request }) => {
        // Get testing token from page
        await page.goto('/schedule');
        const sessionToken = await page.evaluate(async () => {
            return window.Clerk?.session ? await window.Clerk.session.getToken() : null;
        });
        const authHeaders = sessionToken ? { 'Authorization': `Bearer ${sessionToken}` } : {};

        // Create a new empty customer
        const uniqueSuffix = Date.now().toString() + '_empty';
        const custResponse = await request.post('/api/v1/pwa/customers', {
            data: {
                first_name: 'Empty',
                last_name: `Stats ${uniqueSuffix}`,
                phone: '5550199'
            },
            headers: authHeaders
        });
        const emptyCustomer = await custResponse.json();
        
        await page.goto(`/clients/${emptyCustomer.id}`);
        
        // Verify No Jobs
        await expect(page.getByText('No job history available')).toBeVisible();
        
        // Verify New Job Button
        const newJobBtn = page.getByRole('button', { name: '+ New Job' });
        await expect(newJobBtn).toBeVisible();
    });
});
