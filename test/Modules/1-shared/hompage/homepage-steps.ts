/**
 * Core Homepage Step Definitions
 * Essential homepage functionality that doesn't belong to specific destinations
 * Destination-specific navigation is handled in separate dedicated files
 */

import { createBdd, test } from 'playwright-bdd';

const { Given, When, Then } = createBdd(test);

// Import unique data generator for resetting between test examples
let uniqueDataGenerator: any;

async function loadUniqueDataGenerator() {
  if (!uniqueDataGenerator) {
    try {
      const module = await import('../../../utils/email/unique-data-generator');
      uniqueDataGenerator = module.uniqueDataGenerator;
      console.log(`✅ Unique data generator loaded successfully`);
    } catch (error) {
      console.log(`⚠️ Failed to load unique data generator: ${error}`);
    }
  }
}

// ===== CORE HOMEPAGE STEPS =====

Given('I am on the JDXP homepage', async ({ page }) => {
  // Reset unique data generator for each new test example to ensure login name uniqueness
  try {
    await loadUniqueDataGenerator();
    if (uniqueDataGenerator && typeof uniqueDataGenerator.resetForNewTest === 'function') {
      uniqueDataGenerator.resetForNewTest();
      console.log(`🔄 Reset unique data generator for new test example`);
    } else {
      console.log(`⚠️ Unique data generator not properly loaded or missing resetForNewTest method`);
    }
  } catch (error) {
    console.log(`⚠️ Could not reset unique data generator: ${error}`);
  }

  // Navigate to homepage using BASE_URL from .env file
  const baseUrl = process.env.BASE_URL || 'https://jdxp.nginxdev.egovja.com';
  await page.goto(baseUrl);
  console.log(`🏠 Navigated to JDXP homepage: ${baseUrl}`);
});

When('I navigate back to the homepage', async ({ page }) => {
  const baseUrl = process.env.BASE_URL || 'https://jdxp.nginxdev.egovja.com';
  await page.goto(baseUrl);
  console.log(`🏠 Navigated back to JDXP homepage: ${baseUrl}`);
});

Then('I should see the JDXP homepage', async ({ page }) => {
  // Add specific homepage verification logic here
  await page.waitForSelector('h1'); // Update with actual homepage selector
  console.log('✅ JDXP homepage loaded successfully');
});

When('I click on {string} button on the Homepage', async ({ page }, buttonText: string) => {
  // Use specific selector for "Become a Member" button, fallback to text selector for others
  if (buttonText.toLowerCase().includes('become a member')) {
    await page.click('#nav_register');
  } else {
    await page.click(`button:has-text("${buttonText}")`);
  }
  console.log(`🖱️ Clicked "${buttonText}" button on homepage`);
});

// ===== ADDITIONAL HOMEPAGE STEPS =====

When('I logout from the application', async ({ page }) => {
  await page.click('[data-testid="logout-button"]');
  console.log('🚪 Logged out from application');
});

Then('I should be redirected to the login page after logout', async ({ page }) => {
  await page.waitForSelector('[data-testid="login-form"]');
  console.log('✅ Redirected to login page after logout');
});
