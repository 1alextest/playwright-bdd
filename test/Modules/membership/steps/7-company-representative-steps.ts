/**
 * Company Representative Step Definitions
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
    console.log(`✅ Email utilities loaded successfully for Company Representative form`);
  }
}

const { Given, When, Then } = createBdd(test);

// ===== NAVIGATION STEPS =====

Then('I should see the Company Representative form', async ({ companyRepresentativePage }) => {
  await companyRepresentativePage.verifyPageLoaded();
});

Then('I should see the company representative form', async ({ companyRepresentativePage }) => {
  await companyRepresentativePage.verifyPageLoaded();
});

// ===== FORM FILLING STEPS =====

When('I fill in the Company Representative form with:', async ({ companyRepresentativePage, entityType }, dataTable) => {
  console.log(`📝 Filling Company Representative form for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities and process unique data
  await loadEmailUtils();

  // Process unique data ([@Unique-email] tags, UUID-based names, and email placeholders)
  console.log(`🆔 Processing unique data and email placeholders in Company Representative form...`);
  const data = await processUniqueData(rawData);

  // Convert data table to the format expected by the page object
  const formData = {
    lastName: data['Last Name'],
    firstName: data['First Name'],
    middleName: data['Middle Name'],
    emailAddress: data['Email Address'],
    mobilePhone: data['Mobile Phone'],
    officePhone: data['Office Phone'],
    jobTitle: data['Capacity/Job Title'],
    idDocument: data['ID Document'],
    idNumber: data['ID Number'],
    expiryDate: data['Expiry Date'],
    countryOfIssue: data['Country of Issue'],
    sameAsPrimary: data['Same as Primary Place of Company Representative'] === 'true',
    address: {
      country: data['Country'],
      regionStateProvince: data['Region/State/Province'],
      streetNumber: data['Street Number'],
      streetName: data['Street Name'],
      apartmentSuite: data['Apartment/Suite'],
      cityTown: data['City/Town'],
      postalCode: data['Postal/Zip Code'],
      poBoxNumber: data['PO Box Number'],
      postOfficeRegion: data['Post Office/Region'],
    },
  };

  await companyRepresentativePage.fillCompanyRepresentativeForm(formData);
});

// REMOVED: Duplicate step definition without UUID processing
// The feature file should use the step definition above (line 35) which includes processUniqueData

When('I click the Next button on the Company Representative form', async ({ companyRepresentativePage }) => {
  await companyRepresentativePage.clickNext();
});

When('I click the Next button on the company representative page', async ({ companyRepresentativePage }) => {
  await companyRepresentativePage.clickNext();
});

// ===== INDIVIDUAL FIELD STEPS =====

When('I fill in company representative last name {string}', async ({ companyRepresentativePage }, lastName: string) => {
  await companyRepresentativePage.fillLastName(lastName);
});

When('I fill in company representative first name {string}', async ({ companyRepresentativePage }, firstName: string) => {
  await companyRepresentativePage.fillFirstName(firstName);
});

When('I fill in company representative email {string}', async ({ companyRepresentativePage }, email: string) => {
  await companyRepresentativePage.fillEmailAddress(email);
});

When('I fill in company representative job title {string}', async ({ companyRepresentativePage }, title: string) => {
  await companyRepresentativePage.fillJobTitle(title);
});

When('I select company representative ID document {string}', async ({ companyRepresentativePage }, idType: string) => {
  await companyRepresentativePage.selectIdDocument(idType);
});

// ===== VERIFICATION STEPS =====

Then('the company representative form should be completed', async ({ companyRepresentativePage }) => {
  await companyRepresentativePage.verifyFormCompleted();
});