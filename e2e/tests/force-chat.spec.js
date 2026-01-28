import { test, expect } from '@playwright/test';

test.describe('Chat Cards Extended Integration (Forced)', () => {

  test.beforeEach(async ({ page }) => {
    // Aggressively mock ALL API calls to avoid timeouts due to missing backend
    await page.route('**/api/v1/pwa/**', async route => {
        const url = route.request().url();
        const method = route.request().method();
        console.log(`Intercepted: ${method} ${url}`);

        if (url.includes('chat/history')) {
            // Default empty history if not overridden by specific test
            await route.fulfill({ json: [] });
        } else if (url.includes('settings/workflow')) {
            await route.fulfill({ json: { workflow_invoicing: 'manual' } });
        } else if (url.includes('business/info')) {
            await route.fulfill({ json: { name: 'Test Business' } });
        } else if (url.includes('business/employees')) {
            await route.fulfill({ json: [] });
        } else if (url.includes('user/integrations')) {
            await route.fulfill({ json: { google_calendar: { connected: false } } });
        } else if (url.includes('chat/execute')) {
             await route.fulfill({ json: { isExecuted: true, text: 'Executed' } });
        } else {
            // Default 200 OK for anything else to prevent 404/Connection Refused
            await route.fulfill({ json: {} });
        }
    });
  });

  test('should render CheckInCard and allow actions', async ({ page }) => {
    // Override history for this test
    // We need to use a more specific route or just let the global handler handle it?
    // Playwright handlers are matched in order of registration (last registered wins?) or reverse?
    // "Routes are matched in the reverse order of creation"
    
    await page.route('**/api/v1/pwa/chat/history*', async route => {
      const json = [
        {
          id: 1,
          role: 'assistant',
          content: JSON.stringify({
            tool: 'CheckInTool',
            data: {
              timestamp: new Date().toISOString(),
              employeeId: 'EMP-001'
            },
            text: 'You have checked in.'
          }),
          timestamp: new Date().toISOString()
        }
      ];
      await route.fulfill({ json });
    });

    await page.goto('/chat', { waitUntil: 'domcontentloaded' });
    
    // Debug
    console.log('Navigated to /chat');

    await expect(page.locator('text=Shift Started')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('Verified', { exact: true })).toBeVisible();
    await expect(page.locator('text=ID: EMP-001')).toBeVisible();
  });

  test('should render CheckOutCard', async ({ page }) => {
    await page.route('**/api/v1/pwa/chat/history*', async route => {
      const json = [
        {
          id: 2,
          role: 'assistant',
          content: JSON.stringify({
            tool: 'CheckOutTool',
            data: {
              duration: '8h 30m',
              verified: true,
              jobs: [{ id: 101, description: 'Fix Leak', customer_name: 'Alice' }],
              end_time: new Date().toISOString()
            },
            text: 'Shift ended summary.'
          }),
          timestamp: new Date().toISOString()
        }
      ];
      await route.fulfill({ json });
    });

    await page.goto('/chat', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText('Shift Ended', { exact: true })).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=Total: 8h 30m')).toBeVisible();
  });

  test('should render FinishJobCard', async ({ page }) => {
    await page.route('**/api/v1/pwa/chat/history*', async route => {
      const json = [
        {
          id: 3,
          role: 'assistant',
          content: JSON.stringify({
            tool: 'FinishJobTool',
            data: {
              completedJobId: '123',
              nextJobTitle: 'Emergency Repair'
            },
            text: 'Job done.'
          }),
          timestamp: new Date().toISOString()
        }
      ];
      await route.fulfill({ json });
    });

    await page.goto('/chat', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('text=Job #123 marked as complete')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=Emergency Repair')).toBeVisible();
  });

  test('should render SearchCard Results', async ({ page }) => {
      await page.route('**/api/v1/pwa/chat/history*', async route => {
      const json = [
        {
          id: 5,
          role: 'assistant',
          content: JSON.stringify({
            tool: 'SearchTool',
            data: {
              query: 'Smith',
              results: [
                 { type: 'job', description: 'Fix Roof', customer_name: 'Smith', id: 10 }
              ]
            },
            text: 'Here are the results.'
          }),
          timestamp: new Date().toISOString()
        }
      ];
      await route.fulfill({ json });
    });

    await page.goto('/chat', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('text=Search Results for "Smith"')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=Fix Roof')).toBeVisible();
  });

  test('should render EditCustomerCard', async ({ page }) => {
    await page.route('**/api/v1/pwa/chat/history*', async route => {
      const json = [
        {
          id: 6,
          role: 'assistant',
          content: JSON.stringify({
            tool: 'EditCustomerTool',
            data: {
              name: 'John Doe',
              phone: '555-0000',
              location: '123 Test St'
            },
            text: 'Edit customer details.'
          }),
          timestamp: new Date().toISOString()
        }
      ];
      await route.fulfill({ json });
    });

    await page.goto('/chat', { waitUntil: 'domcontentloaded' });
    
    // Verify Fields (EditableField renders div initially)
    await expect(page.locator('text=John Doe')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=555-0000')).toBeVisible();
    await expect(page.locator('text=123 Test St')).toBeVisible();
  });

});
