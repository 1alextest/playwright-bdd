/**
 * Primary Contact Step Definitions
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
    console.log(`✅ Email utilities loaded successfully for Primary Contact form`);
  }
}

const { Given, When, Then } = createBdd(test);

// ===== NAVIGATION STEPS =====

Then('I should see the Primary Contact form', async ({ primaryContactPage }) => {
  await primaryContactPage.verifyPageLoaded();
});

// ===== FORM FILLING STEPS =====

When('I fill in the Primary Contact form with:', async ({ primaryContactPage, entityType }, dataTable) => {
  console.log(`📝 Filling Primary Contact form for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities
  await loadEmailUtils();

  // Process unique data ([@Unique-email] tags, UUID-based names, and email placeholders)
  console.log(`🆔 Processing unique data and email placeholders in Primary Contact form...`);
  const data = await processUniqueData(rawData);

  // Convert data table to the format expected by the page object
  const formData = {
    lastName: data['Last Name'],
    firstName: data['First Name'],
    middleName: data['Middle Name'],
    emailAddress: data['Email Address'],
    mobilePhone: data['Mobile Phone'],
    officePhone: data['Office Phone'],
    capacityJobTitle: data['Capacity/Job Title'],
    idDocument: data['ID Document'],
    idNumber: data['ID Number'],
    expiryDate: data['Expiry Date'],
    countryOfIssue: data['Country of Issue'],
    // Address fields - default to true for essential flow when not specified
    sameAsPrimary: data['Same as Primary Place of Business Primary Contact'] === 'true' ||
                   data['Same as Primary Place of Business Primary Contact'] === undefined ? true : false,
    address: {
      country: data['Country'],
      regionStateProvince: data['Region/State/Province'],
      streetNumber: data['Street Number'],
      streetName: data['Street Name'],
      apartmentSuite: data['Apartment/Suite/Location Name'],
      cityTown: data['City/Town'],
      postalCode: data['Postal/Zip Code'],
      poBox: data['PO Box Number'],
      postOffice: data['Post Office/Postal Region'],
    },
  };

  await primaryContactPage.fillPrimaryContactForm(formData);
});

When('I click the Next button on the Primary Contact form', async ({ primaryContactPage }) => {
  await primaryContactPage.clickNext();
});

When('I click the Next button on the primary contact page', async ({ primaryContactPage }) => {
  await primaryContactPage.clickNext();
});

// REMOVED: Duplicate step definition without UUID processing
// The feature file should use the step definition above (line 50) which includes processUniqueData

// ===== INDIVIDUAL FIELD STEPS =====

When('I fill in last name {string}', async ({ primaryContactPage }, lastName: string) => {
  await primaryContactPage.fillLastName(lastName);
});

When('I fill in first name {string}', async ({ primaryContactPage }, firstName: string) => {
  await primaryContactPage.fillFirstName(firstName);
});

When('I fill in email address {string}', async ({ primaryContactPage }, email: string) => {
  await primaryContactPage.fillEmailAddress(email);
});

When('I fill in mobile phone {string}', async ({ primaryContactPage }, phone: string) => {
  await primaryContactPage.fillMobilePhone(phone);
});

When('I select ID document {string}', async ({ primaryContactPage }, idType: string) => {
  await primaryContactPage.selectIdDocument(idType);
});

// ===== VERIFICATION STEPS =====

Then('I should see the primary contact form', async ({ primaryContactPage }) => {
  await primaryContactPage.verifyPageLoaded();
});

Then('the primary contact form should be completed', async ({ primaryContactPage }) => {
  await primaryContactPage.verifyFormCompleted();
});