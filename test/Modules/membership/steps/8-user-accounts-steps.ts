/**
 * User Accounts Step Definitions
 * Uses entity-aware fixtures for automatic locator selection
 */

import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/membership.fixtures';

// Lazy import email utilities to avoid initialization during BDD generation
let processUniqueData: any;

async function loadEmailUtils() {
  if (!processUniqueData) {
    // Use CommonJS wrapper for email utilities
    const emailUtils = require('../../../utils/email/email-cjs-wrapper');
    processUniqueData = emailUtils.processUniqueData;
    console.log(`✅ Email utilities loaded successfully for User Accounts form`);
  }
}

const { Given, When, Then } = createBdd(test);

// ===== NAVIGATION STEPS =====

Then('I should see the User Accounts form', async ({ userAccountsPage }) => {
  await userAccountsPage.verifyPageLoaded();
});

Then('I should see the user accounts form', async ({ userAccountsPage }) => {
  await userAccountsPage.verifyPageLoaded();
});

// ===== USER ACCOUNT MANAGEMENT STEPS =====

When('I add a new user account', async ({ userAccountsPage }) => {
  await userAccountsPage.addUserAccount();
});

When('I create a user account with:', async ({ userAccountsPage, entityType }, dataTable) => {
  console.log(`📝 Creating user account for ${entityType} entity`);

  const data = dataTable.rowsHash();

  // Convert data table to the format expected by the page object
  const userData = {
    lastName: data['Last Name'],
    firstName: data['First Name'],
    middleName: data['Middle Name'],
    email: data['Email'],
    mobilePhone: data['Mobile Phone'],
    role: data['Role'],
    idDocument: data['ID Document'],
    idNumber: data['ID Number'],
  };

  await userAccountsPage.createUserAccount(userData);
});

When('I create multiple user accounts:', async ({ userAccountsPage, entityType }, dataTable) => {
  console.log(`📝 Creating multiple user accounts for ${entityType} entity`);

  const rows = dataTable.hashes();
  const usersData = rows.map(row => ({
    lastName: row['Last Name'],
    firstName: row['First Name'],
    middleName: row['Middle Name'],
    email: row['Email'],
    mobilePhone: row['Mobile Phone'],
    role: row['Role'],
    idDocument: row['ID Document'],
    idNumber: row['ID Number'],
  }));

  await userAccountsPage.createMultipleUserAccounts(usersData);
});

When('I click the Next button on the User Accounts form', async ({ userAccountsPage }) => {
  await userAccountsPage.clickNext();
});

When('I click the Next button on the user account details page', async ({ userAccountsPage }) => {
  await userAccountsPage.clickNext();
});

When('I fill in the first user account details with:', async ({ userAccountsPage, entityType }, dataTable) => {
  console.log(`📝 Filling first user account for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities
  await loadEmailUtils();

  // Process unique data but use pre-created firstAdmin email
  console.log(`🆔 Processing unique data and email placeholders in first user account...`);
  const data = await processUniqueData(rawData);

  // Override email with pre-created firstAdmin email
  const { getEmailByKey } = require('../../../utils/email/email-cjs-wrapper');
  const firstAdminEmail = getEmailByKey('firstAdmin');

  const userData = {
    lastName: data['Last Name'],
    firstName: data['First Name'],
    loginName: data['Login Name'],
    email: firstAdminEmail || data['Email Address'], // Use pre-created email or fallback
    description: data['Description'],
  };

  console.log(`🎯 Creating user account 1 for ${entityType} entity`);
  await userAccountsPage.createUserAccount(userData, 0); // User 1 (index 0)
});

When('I fill in the second user account details with:', async ({ userAccountsPage, entityType }, dataTable) => {
  console.log(`📝 Filling second user account for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities
  await loadEmailUtils();

  // Process unique data but use pre-created secondAdmin email
  console.log(`🆔 Processing unique data and email placeholders in second user account...`);
  const data = await processUniqueData(rawData);

  // Override email with pre-created secondAdmin email
  const { getEmailByKey } = require('../../../utils/email/email-cjs-wrapper');
  const secondAdminEmail = getEmailByKey('secondAdmin');

  const userData = {
    lastName: data['Last Name'],
    firstName: data['First Name'],
    loginName: data['Login Name'],
    email: secondAdminEmail || data['Email Address'], // Use pre-created email or fallback
    description: data['Description'],
  };

  console.log(`🎯 Creating user account 2 for ${entityType} entity`);
  await userAccountsPage.createUserAccount(userData, 1); // User 2 (index 1)
});

When('I add user account #{int} with:', async ({ userAccountsPage, entityType }, userNumber: number, dataTable) => {
  console.log(`📝 Adding user account #${userNumber} for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities
  await loadEmailUtils();

  // Process unique data ([@Unique-email] tags, UUID-based names, and email placeholders)
  console.log(`🆔 Processing unique data and email placeholders in user account #${userNumber}...`);
  const data = await processUniqueData(rawData);

  const userData = {
    lastName: data['Last Name'],
    firstName: data['First Name'],
    loginName: data['Login Name'],
    email: data['Email Address'],
    description: data['Description'],
  };

  await userAccountsPage.createUserAccount(userData, userNumber - 1); // Convert to 0-based index
});

// ===== INDIVIDUAL USER STEPS =====

When('I fill in user {int} last name {string}', async ({ userAccountsPage }, userIndex: number, lastName: string) => {
  await userAccountsPage.fillUserLastName(lastName, userIndex - 1); // Convert to 0-based index
});

When('I fill in user {int} first name {string}', async ({ userAccountsPage }, userIndex: number, firstName: string) => {
  await userAccountsPage.fillUserFirstName(firstName, userIndex - 1);
});

When('I fill in user {int} email {string}', async ({ userAccountsPage }, userIndex: number, email: string) => {
  await userAccountsPage.fillUserEmail(email, userIndex - 1);
});

When('I select user {int} role {string}', async ({ userAccountsPage }, userIndex: number, role: string) => {
  await userAccountsPage.selectUserRole(role, userIndex - 1);
});

When('I remove user {int}', async ({ userAccountsPage }, userIndex: number) => {
  await userAccountsPage.removeUserAccount(userIndex - 1);
});

// ===== VERIFICATION STEPS =====

Then('the user accounts form should be completed', async ({ userAccountsPage }) => {
  await userAccountsPage.verifyFormCompleted();
});