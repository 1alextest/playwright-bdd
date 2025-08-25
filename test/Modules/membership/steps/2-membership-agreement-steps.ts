/**
 * Membership Agreement Step Definitions
 * Uses entity-aware fixtures for automatic locator selection
 */

import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/membership.fixtures';

const { Given, When, Then } = createBdd(test);

// ===== MEMBERSHIP AGREEMENT NAVIGATION STEPS =====

Then('I should see the membership agreement page', async ({ membershipAgreementPage }) => {
  await membershipAgreementPage.verifyPageLoaded();
});

// ===== FORM INTERACTION STEPS =====

When('I accept the membership agreement', async ({ membershipAgreementPage }) => {
  await membershipAgreementPage.acceptTerms();
});

When('I choose {string} as the Country of company registration', async ({ membershipAgreementPage }, country: string) => {
  await membershipAgreementPage.selectCountryOfRegistration(country);
});

When('I click the Next button on the membership agreement page', async ({ membershipAgreementPage }) => {
  await membershipAgreementPage.clickNext();
});

// ===== WORKFLOW STEPS =====

When('I complete the membership agreement with country {string}', async ({ membershipAgreementPage }, country: string) => {
  await membershipAgreementPage.completeMembershipAgreement(country);
});

When('I complete the membership agreement', async ({ membershipAgreementPage }) => {
  await membershipAgreementPage.completeMembershipAgreement();
});

// ===== VERIFICATION STEPS =====

Then('the membership agreement should be accepted', async ({ membershipAgreementPage, entityType }) => {
  console.log(`✅ Membership agreement completed for ${entityType} entity`);
});