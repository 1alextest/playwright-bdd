/**
 * Review Submit Step Definitions
 * Uses entity-aware fixtures for automatic locator selection
 */

import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/membership.fixtures';

const { Given, When, Then } = createBdd(test);

// ===== NAVIGATION STEPS =====

Then('I should see the Review & Submit page', async ({ reviewSubmitPage }) => {
  await reviewSubmitPage.verifyPageLoaded();
});

// ===== FORM INTERACTION STEPS =====

When('I accept the certification', async ({ reviewSubmitPage }) => {
  await reviewSubmitPage.acceptCertification();
});

When('I click the Submit button', async ({ reviewSubmitPage }) => {
  await reviewSubmitPage.clickSubmit();
});

// ===== WORKFLOW STEPS =====

When('I complete the review and submit', async ({ reviewSubmitPage }) => {
  await reviewSubmitPage.completeReviewAndSubmit();
});

// ===== VERIFICATION STEPS =====

Then('I should see the review and submit page', async ({ reviewSubmitPage }) => {
  await reviewSubmitPage.verifyPageLoaded();
});

// Note: "I should see the Review & Submit page" is already defined above at line 13

When('I check the certification checkbox', async ({ reviewSubmitPage }) => {
  await reviewSubmitPage.acceptCertification();
});

// Note: "I click the Submit button" is already defined above at line 23

// Note: "I complete the review and submit" is already defined above at line 29

// Note: "I should see the submission confirmation" is already defined above at line 51

// Note: Confirmation page step has been moved to 11-request-submitted-steps.ts

// Note: All confirmation page steps have been moved to 11-request-submitted-steps.ts

Then('the submission should be completed', async ({ reviewSubmitPage }) => {
  await reviewSubmitPage.verifySubmissionCompleted();
});

Then('I should see the submission confirmation', async ({ reviewSubmitPage, entityType }) => {
  console.log(`✅ Submission confirmed for ${entityType} entity`);
  await reviewSubmitPage.verifySubmissionCompleted();
});