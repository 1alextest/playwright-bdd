/**
 * Homepage Navigation to Login Page
 * Specific step definitions for navigating from homepage to login
 */

import { createBdd, test } from 'playwright-bdd';

const { Given, When, Then } = createBdd(test);

// ===== LOGIN PAGE NAVIGATION =====

When('I navigate to the Login page', async ({ page }) => {
  await page.click('button:has-text("Login")');
  console.log('🎯 Navigated to Login page');
});

// ===== LOGIN PAGE VERIFICATION =====

Then('I should see the Login option', async ({ page }) => {
  await page.waitForSelector('button:has-text("Login")');
  console.log('✅ Login option is visible on homepage');
});

Then('I should see the login form', async ({ page }) => {
  await page.waitForSelector('form[name="login"], input[name="username"], input[name="email"]');
  console.log('✅ Login form is visible');
});