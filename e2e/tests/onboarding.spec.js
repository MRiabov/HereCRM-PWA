import { test, expect } from '@playwright/test';

test.describe('Onboarding Flow', () => {
    
    test.beforeEach(async ({ page }) => {
        // Mock common backend endpoints to prevent connection errors
        await page.route(/\/api\/v1\/pwa\/business\/info/, async route => {
            await route.fulfill({ status: 404, json: { error: 'Not found' } });
        });

        // Mock onboarding choice endpoint
        await page.route(/\/api\/v1\/pwa\/onboarding\/choice/, async route => {
            if (route.request().method() === 'POST') {
                const payload = route.request().postDataJSON();
                await route.fulfill({
                    status: 200,
                    json: { status: 'success', ...payload }
                });
            }
        });

        // We need to bypass the default business_id in SettingsContext.jsx for E2E mode
        // if we want to see the onboarding screen.
        await page.addInitScript(() => {
            window.__FORCE_NO_BUSINESS__ = true;
        });
    });

    test('should show onboarding screen when no business is associated', async ({ page }) => {
        await page.goto('/');
        
        // Check Welcome text
        await expect(page.getByText('Welcome to HereCRM')).toBeVisible();
        await expect(page.getByText('Create a New Business')).toBeVisible();
        await expect(page.getByText('Join a Business')).toBeVisible();
    });

    test('should allow creating a new business', async ({ page }) => {
        await page.goto('/');
        
        // Click Create
        await page.getByText('Create a New Business').click();
        
        // Fill name
        await page.getByLabel('Business Name').fill('My New Test Biz');
        
        // Mock the user.reload() polling in OnboardingScreen.jsx
        // Since we can't easily trigger a real Clerk reload that changes metadata in a mock environment,
        // we'll mock window.location.href assignment if we were to test the full redirection,
        // but for now let's just test the form submission.
        
        const createBtn = page.getByRole('button', { name: 'Create Business' });
        await expect(createBtn).toBeVisible();
        
        // Intercept the redirect or check for "Creating..." state
        await createBtn.click();
        await expect(page.getByText('Creating...')).toBeVisible();
    });

    test('should allow joining with an invite code', async ({ page }) => {
        await page.goto('/');
        
        // Click Join
        await page.getByText('Join a Business').click();
        
        // Fill code
        await page.getByPlaceholder('XXXXXX').fill('TESTCODE');
        
        const joinBtn = page.getByRole('button', { name: 'Join Business' });
        await expect(joinBtn).toBeVisible();
        
        await joinBtn.click();
        await expect(page.getByText('Joining...')).toBeVisible();
    });

    test('should allow going back from create/join steps', async ({ page }) => {
        await page.goto('/');
        
        // Join -> Back
        await page.getByText('Join a Business').click();
        await page.getByRole('button', { name: 'Back' }).click();
        await expect(page.getByText('Create a New Business')).toBeVisible();
        
        // Create -> Back
        await page.getByText('Create a New Business').click();
        await page.getByRole('button', { name: 'Back' }).click();
        await expect(page.getByText('Join a Business')).toBeVisible();
    });
});
