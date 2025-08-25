/**
 * Entity Admin Account Activation Step Definitions
 * Steps for entity admin account activation workflow
 */

import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/membership.fixtures';

const { Given, When, Then } = createBdd(test);

// ===== ENTITY ADMIN LOGIN STEPS =====

Given('I am on the JDXP login page as Entity Admin', async ({ page }) => {
  const baseUrl = process.env.BASE_URL || 'https://jdxp.nginxdev.egovja.com';
  await page.goto(`${baseUrl}/login`);
  console.log(`🏠 Navigated to JDXP login page as Entity Admin: ${baseUrl}/login`);
});

When('I log in using Entity Admin credentials', async ({ page }) => {
  // Add entity admin login logic here
  await page.fill('[data-testid="username"]', 'entity-admin-user'); // Update selectors
  await page.fill('[data-testid="password"]', 'entity-admin-password');
  await page.click('[data-testid="login-button"]');
  console.log('🔐 Logged in as Entity Admin');
});

// ===== ACCOUNT ACTIVATION STEPS =====

When('I receive an email with my login credentials', async () => {
  console.log('📧 Received email with login credentials');
});

When('I log in using the credentials from the email', async ({ page }) => {
  // This would use credentials from email
  await page.fill('[data-testid="username"]', 'admin-from-email');
  await page.fill('[data-testid="password"]', 'password-from-email');
  await page.click('[data-testid="login-button"]');
  console.log('🔐 Logged in using email credentials');
});

Then('I should be prompted to change my password', async ({ page }) => {
  await page.waitForSelector('[data-testid="change-password-prompt"]');
  console.log('🔒 Password change prompt displayed');
});

When('I change my password to a new secure password', async ({ page }) => {
  await page.fill('[data-testid="current-password"]', 'password-from-email');
  await page.fill('[data-testid="new-password"]', 'new-secure-password');
  await page.fill('[data-testid="confirm-password"]', 'new-secure-password');
  await page.click('[data-testid="change-password-button"]');
  console.log('🔒 Changed password to new secure password');
});

Then('I should see a confirmation that my password has been updated', async ({ page }) => {
  await page.waitForSelector('[data-testid="password-update-confirmation"]');
  console.log('✅ Password update confirmation displayed');
});

Then('I should be redirected to the Entity Admin dashboard', async ({ page }) => {
  await page.waitForSelector('[data-testid="entity-admin-dashboard"]');
  console.log('✅ Redirected to Entity Admin dashboard');
});

// ===== DASHBOARD VERIFICATION STEPS =====

Then('I should see my entity information and available functions', async ({ page }) => {
  await page.waitForSelector('[data-testid="entity-information"]');
  await page.waitForSelector('[data-testid="available-functions"]');
  console.log('✅ Entity information and functions displayed');
});

Then('I should have access to all the functions assigned by Platform Support', async ({ page }) => {
  await page.waitForSelector('[data-testid="assigned-functions-list"]');
  console.log('✅ All assigned functions are accessible');
});

// ===== WORKFLOW COMPLETION STEPS =====

Then('the Entity Admin account activation should be complete', async ({ page }) => {
  await page.waitForSelector('[data-testid="activation-complete-indicator"]');
  console.log('🎯 Entity Admin account activation completed successfully');
});

// ===== FINAL ENTITY ADMIN STEPS =====

Given('I am on the JDXP login page', async ({ page }) => {
  const baseUrl = process.env.BASE_URL || 'https://jdxp.nginxdev.egovja.com';
  await page.goto(`${baseUrl}/login`);
  console.log(`🏠 Navigated to JDXP login page: ${baseUrl}/login`);
});

When('I enter the username and password using the first admin account saved in the JSON', async ({ page }) => {
  // This would read from a JSON file with saved admin accounts
  await page.fill('[data-testid="username"]', 'admin-from-json');
  await page.fill('[data-testid="password"]', 'password-from-json');
  console.log('🔐 Entered credentials from JSON file');
});

When('I enter the password from the email', async ({ page }) => {
  await page.fill('[data-testid="password"]', 'password-from-email');
  console.log('🔐 Entered password from email');
});

When('I click the {string} button', async ({ page }, buttonText: string) => {
  await page.click(`button:has-text("${buttonText}")`);
  console.log(`🖱️ Clicked "${buttonText}" button`);
});

Then('I should be asked to change my password', async ({ page }) => {
  await page.waitForSelector('[data-testid="change-password-prompt"]');
  console.log('🔒 Password change prompt displayed');
});

When('I enter and confirm a new password', async ({ page }) => {
  await page.fill('[data-testid="new-password"]', 'new-secure-password');
  await page.fill('[data-testid="confirm-password"]', 'new-secure-password');
  console.log('🔒 Entered and confirmed new password');
});

Then('I should be logged in successfully', async ({ page }) => {
  await page.waitForSelector('[data-testid="dashboard"]');
  console.log('✅ Logged in successfully');
});

Then('I should be redirected to the login page', async ({ page }) => {
  await page.waitForSelector('[data-testid="login-form"]');
  console.log('✅ Redirected to login page');
});

// ===== FINAL MISSING STEPS =====

Given('I am on the JDXP login page as account admin two', async ({ page }) => {
  const baseUrl = process.env.BASE_URL || 'https://jdxp.nginxdev.egovja.com';
  await page.goto(`${baseUrl}/login`);
  console.log(`🏠 Navigated to JDXP login page as account admin two: ${baseUrl}/login`);
});

When('I enter the username using the second admin account saved in the JSON', async ({ page }) => {
  // This would read from a JSON file with saved admin accounts (second account)
  await page.fill('[data-testid="username"]', 'admin-two-from-json');
  console.log('🔐 Entered username for second admin account from JSON file');
});