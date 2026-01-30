import { clerkSetup, setupClerkTestingToken } from "@clerk/testing/playwright";
import { test as setup, expect } from "@playwright/test";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const authFile = path.join(__dirname, "../../playwright/.clerk/user.json");

// Limit timeout for auth setup to 30s (don't set higher to fail fast.)
setup.setTimeout(30000);

setup("authenticate", async ({ page }) => {
  // 1. Setup the testing token route interceptor BEFORE navigation
  await setupClerkTestingToken({ page });

  // 2. Navigate to a page where Clerk SDK will load
  await page.goto("/sign-in");

  // 4. Wait for Clerk SDK to be fully loaded
  await page.waitForFunction(
    () => {
      return window.Clerk !== undefined && window.Clerk.loaded === true;
    },
    { timeout: 8000 },
  );

  console.log("Clerk SDK loaded, checking current session...");

  // Check if we are already signed in
  const currentStatus = await page.evaluate(() => {
    return {
      user: window.Clerk.user ? window.Clerk.user.id : null,
      signInStatus: window.Clerk.client.signIn.status,
    };
  });

  console.log("Current Clerk status:", JSON.stringify(currentStatus, null, 2));

  if (currentStatus.user) {
    console.log("Already signed in as:", currentStatus.user);
  } else {
    // Get credentials from environment variables
    const testUsername = process.env.E2E_CLERK_USER_USERNAME;
    const testPassword = process.env.E2E_CLERK_USER_PASSWORD;

    if (!testUsername || !testPassword) {
      throw new Error(
        "E2E_CLERK_USER_USERNAME and E2E_CLERK_USER_PASSWORD must be set in .env.testing",
      );
    }

    console.log(`Attempting sign in for ${testUsername}...`);

    // 5. Sign in with password and handle 2FA if needed
    let signInResult = await page.evaluate(
      async (params) => {
        try {
          const signIn = window.Clerk.client.signIn;
          // If there's an existing sign-in attempt, we might need to reset or handle it
          const result = await signIn.create(params);
          return {
            status: result.status,
            createdSessionId: result.createdSessionId,
            firstFactorVerification: result.firstFactorVerification?.status,
            secondFactorVerification: result.secondFactorVerification?.status,
            supportedSecondFactors: result.supportedSecondFactors?.map(
              (f) => f.strategy,
            ),
            identifier: result.identifier,
          };
        } catch (e) {
          return {
            error: e.message,
            errors: e.errors?.map((err) => err.message),
          };
        }
      },
      {
        strategy: "password",
        identifier: testUsername,
        password: testPassword,
      },
    );

    if (signInResult.status === null) {
      console.warn("Sign-in status is null, reloading page and retrying...");
      await page.reload();
      await page.waitForFunction(() => window.Clerk?.loaded === true);
      signInResult = await page.evaluate(
        async (params) => {
          try {
            const result = await window.Clerk.client.signIn.create(params);
            return {
              status: result.status,
              createdSessionId: result.createdSessionId,
              identifier: result.identifier,
            };
          } catch (e) {
            return { error: e.message };
          }
        },
        {
          strategy: "password",
          identifier: testUsername,
          password: testPassword,
        },
      );
    }

    console.log("SignIn result:", JSON.stringify(signInResult, null, 2));

    if (signInResult.error) {
      throw new Error(
        `Sign in failed: ${signInResult.error} - ${signInResult.errors?.join(", ")}`,
      );
    }

    if (signInResult.createdSessionId) {
      console.log("Session created:", signInResult.createdSessionId);
      await page.evaluate(async (sessionId) => {
        await window.Clerk.setActive({ session: sessionId });
      }, signInResult.createdSessionId);
    } else if (signInResult.status !== "needs_second_factor") {
      throw new Error(`Unexpected sign-in status: ${signInResult.status}`);
    }
  }

  // Handle 2FA if required
  // Need to make signInResult available here if we were ALREADY signed in
  const finalSignInStatus = await page.evaluate(
    () => window.Clerk.client.signIn.status,
  );

  if (finalSignInStatus === "needs_second_factor") {
    const supportedFactors = await page.evaluate(() =>
      window.Clerk.client.signIn.supportedSecondFactors?.map((f) => f.strategy),
    );
    console.log("2FA required. Supported factors:", supportedFactors);

    // For test emails with +clerk_test, we can use the magic code 424242
    // Try TOTP first, then phone_code, then email_code
    const strategies = supportedFactors || [];

    let secondFactorComplete = false;

    for (const strategy of ["totp", "phone_code", "email_code"]) {
      if (strategies.includes(strategy)) {
        console.log(`Attempting 2FA with strategy: ${strategy}`);

        const secondFactorResult = await page.evaluate(
          async ({ strategy, code }) => {
            try {
              const signIn = window.Clerk.client.signIn;

              // For email_code, we need to prepare first, then attempt
              if (strategy === "email_code") {
                // Find the email address factor
                const emailFactor = signIn.supportedSecondFactors?.find(
                  (f) => f.strategy === "email_code",
                );
                if (emailFactor) {
                  await signIn.prepareSecondFactor({
                    strategy: "email_code",
                    emailAddressId: emailFactor.emailAddressId,
                  });
                }
              }

              // Attempt the second factor with test code
              const result = await signIn.attemptSecondFactor({
                strategy,
                code,
              });

              return {
                status: result.status,
                createdSessionId: result.createdSessionId,
              };
            } catch (e) {
              return { error: e.message };
            }
          },
          { strategy, code: "424242" },
        );

        console.log(
          `2FA ${strategy} result:`,
          JSON.stringify(secondFactorResult, null, 2),
        );

        if (secondFactorResult.createdSessionId) {
          console.log(
            "Session created after 2FA:",
            secondFactorResult.createdSessionId,
          );
          await page.evaluate(async (sessionId) => {
            await window.Clerk.setActive({ session: sessionId });
          }, secondFactorResult.createdSessionId);
          secondFactorComplete = true;
          break;
        }
      }
    }

    if (!secondFactorComplete) {
      throw new Error(
        "Test user has 2FA enabled that cannot be bypassed in testing. " +
          "Please disable 2FA for the test user in Clerk Dashboard, or use a test user without 2FA. " +
          `Supported factors: ${strategies.join(", ")}`,
      );
    }
  } else if (signInResult.createdSessionId) {
    console.log("Session created:", signInResult.createdSessionId);
    await page.evaluate(async (sessionId) => {
      await window.Clerk.setActive({ session: sessionId });
    }, signInResult.createdSessionId);
  } else {
    throw new Error(`Unexpected sign-in status: ${signInResult.status}`);
  }

  // 14. Preserve E2E Mode across reloads if VITE_E2E_TEST_MODE is true in env
  await page.evaluate(() => {
    localStorage.setItem("__E2E_TEST_MODE__", "true");
  });

  // 15. Verify the user is now authenticated
  await page.waitForFunction(
    () => {
      return window.Clerk?.user !== null && window.Clerk?.user !== undefined;
    },
    { timeout: 5000 },
  );

  const userId = await page.evaluate(() => window.Clerk?.user?.id);
  console.log("Successfully authenticated as user:", userId);

  // 7. Navigate to schedule page to verify protected routes work
  await page.goto("/schedule");

  // 8. Wait for the app to settle (either schedule page or onboarding)
  // In E2E mode with VITE_E2E_TEST_MODE=true, business_id is auto-assigned
  try {
    await page.waitForSelector("text=Schedule", {
      state: "visible",
      timeout: 5000,
    });
    console.log("Schedule page loaded successfully");
  } catch (e) {
    // Check if we're on onboarding instead
    const url = page.url();
    console.log("Current URL:", url);

    // Take a screenshot for debugging
    await page.screenshot({ path: "test-results/auth-debug.png" });

    // Verify we're still authenticated
    const isAuthenticated = await page.evaluate(
      () => window.Clerk?.user !== null,
    );
    console.log("Is authenticated:", isAuthenticated);

    if (!isAuthenticated) {
      throw new Error("Authentication was lost after navigation");
    }

    // If we're on onboarding, that's still a valid authenticated state
    console.log("User is authenticated but may be on onboarding screen");
  }

  // 9. Save storage state for other tests to use
  await page.context().storageState({ path: authFile });
  console.log("Auth state saved to:", authFile);
});
