/**
 * Local Representative Step Definitions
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
    console.log(`✅ Email utilities loaded successfully for Local Representative form`);
  }
}

const { Given, When, Then } = createBdd(test);

// ===== NAVIGATION STEPS =====

Then('I should see the Local Representative form', async ({ localRepresentativePage }) => {
  await localRepresentativePage.verifyPageLoaded();
});

// ===== FORM FILLING STEPS =====

When('I fill in the Local Representative form with:', async ({ localRepresentativePage, entityType }, dataTable) => {
  console.log(`📝 Filling Local Representative form for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities and process unique data
  await loadEmailUtils();

  // Process unique data ([@Unique-email] tags, UUID-based names, and email placeholders)
  console.log(`🆔 Processing unique data and email placeholders in Local Representative form...`);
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
    address: {
      country: data['Country'],
      parish: data['Parish'],
      streetNumber: data['Street Number'],
      streetName: data['Street Name'],
      apartmentSuite: data['Apartment/Suite'],
      cityTown: data['City/Town'],
      postalCode: data['Postal/Zip Code'],
      poBoxNumber: data['PO Box Number'],
      postOfficeRegion: data['Post Office/Region'],
    },
  };

  await localRepresentativePage.fillLocalRepresentativeForm(formData);
});

When('I click the Next button on the Local Representative form', async ({ localRepresentativePage }) => {
  await localRepresentativePage.clickNext();
});

// ===== INDIVIDUAL FIELD STEPS =====

When('I fill in local representative last name {string}', async ({ localRepresentativePage }, lastName: string) => {
  await localRepresentativePage.fillLastName(lastName);
});

When('I fill in local representative first name {string}', async ({ localRepresentativePage }, firstName: string) => {
  await localRepresentativePage.fillFirstName(firstName);
});

When('I fill in local representative email {string}', async ({ localRepresentativePage }, email: string) => {
  await localRepresentativePage.fillEmailAddress(email);
});

When('I fill in local representative mobile phone {string}', async ({ localRepresentativePage }, phone: string) => {
  await localRepresentativePage.fillMobilePhone(phone);
});

// ===== ENTITY-AWARE STEPS =====

When('I skip the Local Representative form for local entity', async ({ localRepresentativePage }) => {
  await localRepresentativePage.skipForLocalEntity();
});

// ===== VERIFICATION STEPS =====

Then('the local representative form should be completed', async ({ localRepresentativePage }) => {
  await localRepresentativePage.verifyFormCompleted();
});