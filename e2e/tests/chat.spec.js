import { test, expect } from '@playwright/test';

test.describe('Chat Cards Integration', () => {
    
  test.beforeEach(async ({ page }) => {
     // Mock common backend endpoints to prevent connection errors
     await page.route(/\/api\/v1\/pwa\/business\/info/, async route => {
        await route.fulfill({ json: { id: 1, name: 'Test Business', address: '123 Test St' } });
     });
     
     await page.route(/\/api\/v1\/pwa\/business\/employees/, async route => {
        await route.fulfill({ json: [] });
     });
     
     await page.route(/\/api\/v1\/pwa\/user\/integrations/, async route => {
        await route.fulfill({ json: [] });
     });

     await page.route(/\/api\/v1\/pwa\/settings\/workflow/, async route => {
         await route.fulfill({ json: {} });
     });

     // Mock Health Check to prevent BackendHealthAlert or blocking
     await page.route(/\/health/, async route => {
         await route.fulfill({ status: 200, body: 'OK' });
     });

     // Mock Jobs fetch which might happen on dashboard/init
     await page.route(/\/api\/v1\/pwa\/jobs\//, async route => {
         await route.fulfill({ json: [] }); // Empty jobs list
     });

     // Mock Analytics/PostHog to reduce noise
     await page.route(/\/api\/v1\/pwa\/analytics\/proxy\/.*/, async route => {
         await route.fulfill({ status: 200, json: {} });
     });
  });

  test('should render Add Job card and allow confirmation', async ({ page }) => {
    // 1. Mock Chat History to show the card
    await page.route(/\/chat\/history/, async route => {
      const json = [
        {
          id: 1,
          role: 'assistant',
          content: JSON.stringify({
            tool: 'AddJobTool',
            data: {
              description: 'Fix leaking tap',
              customer_name: 'John Doe',
              location: '123 Main St',
              price: 150
            },
            text: 'I have prepared a job draft.'
          }),
          timestamp: new Date().toISOString()
        }
      ];
      await route.fulfill({ json });
    });

    // 2. Mock Execute Tool Endpoint
    await page.route(/\/chat\/execute/, async route => {
        // Verify payload if needed
        const requestBody = JSON.parse(route.request().postData());
        expect(requestBody.tool_name).toBe('AddJobTool');
        expect(requestBody.arguments.customer_name).toBe('John Doe');

        const json = {
            tool: 'AddJobTool',
            isExecuted: true,
            text: 'Job successfully created!',
            data: { ...requestBody.arguments, job_id: 123 }
        };
        await route.fulfill({ json });
    });

    // 3. Go to Chat
    await page.goto('/chat');
    
    // 4. Validate Card Rendering
    await expect(page.locator('text=New Job Draft')).toBeVisible();
    await expect(page.locator('input[value="John Doe"]')).toBeVisible();
    await expect(page.locator('input[value="Fix leaking tap"]')).toBeVisible();
    
    // 5. Click Confirm
    const confirmBtn = page.getByRole('button', { name: /Confirm & Create Job/i });
    await expect(confirmBtn).toBeEnabled();
    await confirmBtn.click();

    // 6. Validate UI Update (Optimistic or Response based)
    // The card should update to "Confirmed" or "Job Confirmed" based on AddJobCard.jsx logic
    await expect(page.locator('text=Job Confirmed')).toBeVisible();
    await expect(page.locator('text=Job successfully created!')).toBeVisible();
  });

  test('should render Add Lead card', async ({ page }) => {
    await page.route(/\/chat\/history/, async route => {
       const json = [
        {
          id: 2,
           role: 'assistant',
          content: JSON.stringify({
            tool: 'AddLeadTool',
            data: {
              name: 'Jane Smith',
              phone: '555-0123',
              street: '456 Oak Ave'
            },
            text: 'Here is the lead draft.'
          }),
          timestamp: new Date().toISOString()
        }
      ];
      await route.fulfill({ json });
    });

    await page.goto('/chat');
    await expect(page.locator('text=New Lead Draft')).toBeVisible();
    await expect(page.locator('input[value="Jane Smith"]')).toBeVisible();
    await expect(page.locator('input[value="555-0123"]')).toBeVisible();
    
    // Check if address renders (it might be in a div depending on editing state or component)
    // AddLeadCard renders address in a div when not editing
    await expect(page.locator('text=456 Oak Ave')).toBeVisible();
  });
  
  test('should render Schedule card with jobs', async ({ page }) => {
     await page.route(/\/chat\/history/, async route => {
       const json = [
        {
          id: 3,
           role: 'assistant',
           content: JSON.stringify({
            tool: 'ShowScheduleTool',
            data: {
               date: new Date().toISOString(),
               jobs: [
                   {
                       id: 101,
                       time: '10:00 AM',
                       title: 'Morning Repair',
                       address: '101 First St',
                       status: 'SCHEDULED'
                   },
                   {
                       id: 102,
                       time: '02:00 PM',
                       title: 'Afternoon Install',
                       address: '202 Second St',
                       status: 'SCHEDULED'
                   }
               ]
            },
            text: 'Here is your schedule.'
          }),
          timestamp: new Date().toISOString()
        }
      ];
      await route.fulfill({ json });
    });

    await page.goto('/chat');
    await expect(page.getByText('Your Schedule', { exact: true })).toBeVisible();
    await expect(page.locator('text=Morning Repair')).toBeVisible();
    await expect(page.locator('text=Afternoon Install')).toBeVisible();
    await expect(page.locator('text=10:00')).toBeVisible();
    await expect(page.getByRole('button', { name: /Optimize Route/i })).toBeVisible();
  });

  test('should handle user sending a message', async ({ page }) => {
      // Mock history as empty initially
      await page.route(/\/chat\/history/, async route => {
          await route.fulfill({ json: [] });
      });

      // Mock Send message endpoint
      await page.route(/\/chat\/send/, async route => {
          const requestBody = JSON.parse(route.request().postData());
          expect(requestBody.message).toBe('Add a job for Alice');
          
          await route.fulfill({
              json: {
                  text: 'I can help with that.',
                  tool: 'AddJobTool',
                  data: { customer_name: 'Alice' },
                  isCard: true
              }
          });
      });

      await page.goto('/chat');
      
      // Type and send
      await page.fill('textarea[placeholder="Type a message..."]', 'Add a job for Alice');
      await page.click('button:has-text("send")');

      // Verify response appears
      await expect(page.locator('text=New Job Draft')).toBeVisible();
      await expect(page.locator('input[value="Alice"]')).toBeVisible();
  });
});
