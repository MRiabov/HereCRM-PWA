import { clerkSetup } from '@clerk/testing/playwright';

async function globalSetup() {
  try {
    await clerkSetup();
  } catch (error) {
    console.warn('Warning: Clerk global setup failed. This might be due to invalid keys in .env.testing.');
    console.warn('Converting to warning to allow tests to proceed with fallback auth mechanism.');
    console.warn(error);
  }
}

export default globalSetup;
