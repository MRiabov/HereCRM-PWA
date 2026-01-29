# Integration Testing Guide

This project uses **Full Integration Testing**. Tests run against a production-built frontend and a real backend with an in-memory SQLite database and mocked external services (LLM, Auth).

## How to Run Tests

### Command Line

To run specific integration tests (e.g., Client Profile):

```bash
# Navigate to the PWA directory
cd HereCRM-PWA

# Run the integration spec
npx playwright test e2e/tests/client-profile.spec.js
```

To run all integration tests:

```bash
npx playwright test
```

## How it Works

When you run `npx playwright test`, Playwright automatically starts two servers based on `playwright.config.js`:

1. **Frontend**: Runs `npm run build && npm run preview` (port 4173).
    - API requests are proxied to port 8000 via `vite.config.js`.
2. **Backend**: Runs the Python FastAPI server (port 8000).
    - `DATABASE_URL=sqlite+aiosqlite:///:memory:`: Uses a fresh, in-memory DB for isolation.
    - `MOCK_LLM_MODE=true`: Uses deterministic responses for AI tools.
    - `MOCK_AUTH_MODE=true`: Bypasses Clerk validation and uses a unified "Mock User" identity.

## Writing New Integration Tests

1. **Avoid `page.route`**: Do not mock network requests. Let the app talk to the real backend.
2. **Setup Data via API**: Use the `page.request` fixture in `beforeEach` to seed the database for your test case.

    ```javascript
    test.beforeEach(async ({ page }) => {
        // This request is automatically authenticated as the Mock User
        const response = await page.request.post('/api/v1/pwa/customers', {
            data: { first_name: 'John', last_name: 'Doe', phone: '5550000' }
        });
        const customer = await response.json();
    });
    ```

3. **Use Robust Locators**: Since the real UI might be content-heavy, use `getByRole` and `getByText` with regex for flexibility.

4. **Strict Error Enforcement**: To ensure no "silent" backend failures (e.g., logged exceptions that still return 200), wrap your tests in an `afterEach` hook:

    ```javascript
    test.afterEach(async ({ page }) => {
        const response = await page.request.get('/api/v1/pwa/dev/errors');
        if (response.ok()) {
            const { errors } = await response.json();
            if (errors && errors.length > 0) {
                throw new Error(`Backend errors detected: \n${errors.join('\n')}`);
            }
        }
    });

    test.beforeEach(async ({ page }) => {
        await page.request.delete('/api/v1/pwa/dev/errors');
        // ... seed data ...
    });
    ```

## Maintenance

- **Mock LLM**: Update `HereCRM/tests/mocks/mock_llm.py` to add new deterministic responses for AI prompts.
- **Mock Auth**: Managed in `HereCRM/src/api/dependencies/clerk_auth.py`.
