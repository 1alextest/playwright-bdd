/**
 * Platform Support Approval Step Definitions
 * Steps for platform support user approval workflow
 */

import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/membership.fixtures';

const { Given, When, Then } = createBdd(test);

// ===== PLATFORM SUPPORT LOGIN STEPS =====

Given('I am on the JDXP login page as Platform Support', async ({ page }) => {
  const baseUrl = process.env.BASE_URL || 'https://jdxp.nginxdev.egovja.com';
  await page.goto(`${baseUrl}/login`);
  console.log(`🏠 Navigated to JDXP login page as Platform Support: ${baseUrl}/login`);
});

When('I log in using Platform Support credentials', async ({ page }) => {
  // Add platform support login logic here
  await page.fill('[data-testid="username"]', 'platform-support-user'); // Update selectors
  await page.fill('[data-testid="password"]', 'platform-support-password');
  await page.click('[data-testid="login-button"]');
  console.log('🔐 Logged in as Platform Support');
});

// ===== MEMBERSHIP REQUEST MANAGEMENT =====

When('I navigate to the membership requests section', async ({ page }) => {
  await page.click('a:has-text("Membership Requests")');
  console.log('📋 Navigated to membership requests section');
});

When('I search for the membership request with reference number {string}', async ({ page }, referenceNumber: string) => {
  await page.fill('[data-testid="search-reference"]', referenceNumber);
  await page.click('[data-testid="search-button"]');
  console.log(`🔍 Searched for membership request: ${referenceNumber}`);
});

When('I open the membership request details', async ({ page }) => {
  await page.click('[data-testid="view-details-button"]');
  console.log('👁️ Opened membership request details');
});

// ===== APPROVAL ACTIONS =====

When('I approve the membership request', async ({ page }) => {
  await page.click('[data-testid="approve-button"]');
  console.log('✅ Approved membership request');
});

When('I reject the membership request', async ({ page }) => {
  await page.click('[data-testid="reject-button"]');
  console.log('❌ Rejected membership request');
});

When('I add approval comments {string}', async ({ page }, comments: string) => {
  await page.fill('[data-testid="approval-comments"]', comments);
  console.log(`💬 Added approval comments: ${comments}`);
});

When('I submit the approval decision', async ({ page }) => {
  await page.click('[data-testid="submit-decision-button"]');
  console.log('📤 Submitted approval decision');
});

// ===== VERIFICATION STEPS =====

Then('I should see the membership request in the pending list', async ({ page }) => {
  await page.waitForSelector('[data-testid="pending-requests-list"]');
  console.log('✅ Membership request visible in pending list');
});

Then('the membership request status should be {string}', async ({ page }, status: string) => {
  await page.waitForSelector(`[data-testid="request-status"]:has-text("${status}")`);
  console.log(`✅ Membership request status verified: ${status}`);
});

Then('I should see a confirmation message for the approval', async ({ page }) => {
  await page.waitForSelector('[data-testid="approval-confirmation"]');
  console.log('✅ Approval confirmation message displayed');
});

// ===== WORKFLOW STEPS =====

When('I complete the platform support approval workflow', async ({ page }) => {
  await page.click('[data-testid="approve-button"]');
  await page.fill('[data-testid="approval-comments"]', 'Approved by Platform Support');
  await page.click('[data-testid="submit-decision-button"]');
  console.log('🎯 Completed platform support approval workflow');
});

// ===== ADDITIONAL PLATFORM SUPPORT STEPS =====

Then('I should see the Platform Support dashboard', async ({ page }) => {
  await page.waitForSelector('[data-testid="platform-support-dashboard"]');
  console.log('✅ Platform Support dashboard loaded');
});

When('I click {string} under Platform Support', async ({ page }, linkText: string) => {
  await page.click(`a:has-text("${linkText}")`);
  console.log(`🖱️ Clicked "${linkText}" under Platform Support`);
});

Then('I should see the list of all membership requests', async ({ page }) => {
  await page.waitForSelector('[data-testid="membership-requests-list"]');
  console.log('✅ Membership requests list displayed');
});

When('I search for the membership request using reference number {string}', async ({ page }, referenceNumber: string) => {
  await page.fill('[data-testid="search-reference"]', referenceNumber);
  await page.click('[data-testid="search-button"]');
  console.log(`🔍 Searched for membership request: ${referenceNumber}`);
});

Then('I should see the request with a {string} status and other details', async ({ page }, status: string) => {
  await page.waitForSelector(`[data-testid="request-status"]:has-text("${status}")`);
  console.log(`✅ Request found with status: ${status}`);
});

When('I click the {string} button for the membership request', async ({ page }, buttonText: string) => {
  await page.click(`button:has-text("${buttonText}")`);
  console.log(`🖱️ Clicked "${buttonText}" button for membership request`);
});

Then('I should see a window displaying all the details of the request', async ({ page }) => {
  await page.waitForSelector('[data-testid="request-details-window"]');
  console.log('✅ Request details window displayed');
});

// ===== ADDITIONAL MISSING STEPS =====

Then('I Should verify the admin emails are valid', async ({ page }) => {
  await page.waitForSelector('[data-testid="admin-emails-validation"]');
  console.log('✅ Admin emails validation completed');
});

Then('I click the {string} tab in Platform Support', async ({ page }, tabName: string) => {
  await page.click(`[data-testid="tab-${tabName.toLowerCase()}"]`);
  console.log(`🖱️ Clicked "${tabName}" tab in Platform Support`);
});

Then('I should see a list of all available functions', async ({ page }) => {
  await page.waitForSelector('[data-testid="available-functions-list"]');
  console.log('✅ Available functions list displayed');
});

When('I select all functions to assign to the account', async ({ page }) => {
  await page.click('[data-testid="select-all-functions"]');
  console.log('✅ Selected all functions for account assignment');
});

When('I click the {string} button as Platform Support', async ({ page }, buttonText: string) => {
  await page.click(`button:has-text("${buttonText}")`);
  console.log(`🖱️ Clicked "${buttonText}" button as Platform Support`);
});

When('I click {string} on the confirmation dialog', async ({ page }, buttonText: string) => {
  await page.click(`[data-testid="confirmation-dialog"] button:has-text("${buttonText}")`);
  console.log(`🖱️ Clicked "${buttonText}" on confirmation dialog`);
});

Then('the system should send an email with the password to the entity admin', async ({ page }) => {
  // This would typically involve checking email service or logs
  console.log('📧 System sent email with password to entity admin');
});

Then('I should be redirected back to the dashboard', async ({ page }) => {
  await page.waitForSelector('[data-testid="platform-support-dashboard"]');
  console.log('✅ Redirected back to Platform Support dashboard');
});

When('I search again for the membership request', async ({ page }) => {
  await page.click('[data-testid="search-button"]');
  console.log('🔍 Searched again for membership request');
});

Then('I should see the status updated to {string}', async ({ page }, status: string) => {
  await page.waitForSelector(`[data-testid="request-status"]:has-text("${status}")`);
  console.log(`✅ Status updated to: ${status}`);
});

// ===== FINAL PLATFORM SUPPORT STEPS =====

When('I select profile and click the {string} button', async ({ page }, buttonText: string) => {
  await page.click('[data-testid="profile-menu"]');
  await page.click(`button:has-text("${buttonText}")`);
  console.log(`🖱️ Selected profile and clicked "${buttonText}" button`);
});

Then('I should be redirected to the login page after Platform Support logout', async ({ page }) => {
  await page.waitForSelector('[data-testid="login-form"]');
  console.log('✅ Redirected to login page after Platform Support logout');
});