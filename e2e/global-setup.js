import { clerkSetup } from "@clerk/testing/playwright";

async function globalSetup() {
  try {
    await clerkSetup();
  } catch (error) {
    console.error("CRITICAL: Clerk global setup failed.");
    console.error(error);
    throw error;
  }
}

export default globalSetup;
