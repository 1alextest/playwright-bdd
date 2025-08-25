/**
 * Homepage Navigation to Membership Request Form
 * Specific step definitions for navigating from homepage to membership registration
 */

import { createBdd, test } from 'playwright-bdd';

const { Given, When, Then } = createBdd(test);

// ===== MEMBERSHIP REQUEST NAVIGATION =====

When('I navigate to the Membership Request form', async ({ page }) => {
  await page.click('button:has-text("Become a Member")');
  console.log('🎯 Navigated to Membership Request form');
});

// ===== MEMBERSHIP REQUEST VERIFICATION =====

Then('I should see the Membership Request option', async ({ page }) => {
  await page.waitForSelector('button:has-text("Become a Member")');
  console.log('✅ Membership Request option is visible on homepage');
});

// Note: "I should see the membership agreement page" step is defined in membership-specific steps