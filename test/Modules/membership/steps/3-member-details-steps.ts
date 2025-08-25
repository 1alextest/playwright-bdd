/**
 * Member Details Step Definitions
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
    console.log(`✅ Email utilities loaded successfully for Member Details form`);
  }
}

const { Given, When, Then } = createBdd(test);

// ===== NAVIGATION STEPS =====

Then('I should see the Member Details form', async ({ memberDetailsPage }) => {
  await memberDetailsPage.verifyPageLoaded();
});

When('I fill in the Member Details form with:', async ({ memberDetailsPage, entityType }, dataTable) => {
  console.log(`📝 Filling Member Details form for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities
  await loadEmailUtils();

  // Process unique data ([@Unique-email] tags, UUID-based names, and email placeholders)
  console.log(`🆔 Processing unique data and email placeholders in Member Details form...`);
  const data = await processUniqueData(rawData);

  // Convert data table to the format expected by the page object
  const formData = {
    companyTRN: data['Company TRN'],
    branchNumber: data['Branch Number'],
    orgName: data['Full Name of Organization or Company'],
    abbrevName: data['Abbreviated or Shortened Company Name'],
    orgType: data['Organization Type'],
    classification: data['Classification'],
    officePhone: data['Office Phone'],
    officePhone2: data['Office Phone #2'],
    companyEmail: data['Company Email'],
    membershipType: data['Membership Type'],
    rdcCertificate: data['Registered Data Controller Certificate'],
    certificateExpiry: data['Certificate Expiry Date'],
    // Primary Business Address
    primaryBusinessAddress: {
      country: data['Primary Country'],
      state: data['Primary State/Outlying Area/District'],
      streetNumber: data['Primary Street Number'],
      streetName: data['Primary Street Name'],
      apartmentSuite: data['Primary Apartment/Suite/Location Name'],
      cityTown: data['Primary City/Town'],
      zipCode: data['Primary Postal/Zip Code'],
      poBox: data['Primary PO Box Number'],
      postOffice: data['Primary Post Office/Postal Region'],
    },
    // Same as Primary checkbox and Mailing Address
    sameAsPrimary: data['Same as Primary Place of Business Member Details'] === 'true',
    mailingAddress: {
      country: data['Mailing Country'],
      state: data['Mailing State/Outlying Area/District'],
      streetNumber: data['Mailing Street Number'],
      streetName: data['Mailing Street Name'],
      apartmentSuite: data['Mailing Apartment/Suite/Location Name'],
      cityTown: data['Mailing City/Town'],
      zipCode: data['Mailing Postal/Zip Code'],
      poBox: data['Mailing PO Box Number'],
      postOffice: data['Mailing Post Office/Postal Region'],
    },
  };

  await memberDetailsPage.fillMemberDetailsForm(formData);
});

When('I click the Next button on the Member Details form', async ({ memberDetailsPage }) => {
  await memberDetailsPage.clickNext();
});

// ===== VERIFICATION STEPS =====

Then('I should see the company details form', async ({ memberDetailsPage }) => {
  await memberDetailsPage.verifyPageLoaded();
});

// Note: "I should see the Member Details form" is already defined above at line 13

When('I fill in the company details form with:', async ({ memberDetailsPage, entityType }, dataTable) => {
  console.log(`📝 Filling company details form for ${entityType} entity`);

  const data = dataTable.rowsHash();

  // Convert data table to the format expected by the page object
  const formData = {
    companyTRN: data['Company TRN'],
    branchNumber: data['Branch Number'],
    fullNameOfOrganization: data['Full Name of Organization or Company'],
    abbreviatedCompanyName: data['Abbreviated or Shortened Company Name'],
    organizationType: data['Organization Type'],
    classification: data['Classification'],
    officePhone: data['Office Phone'],
    officePhone2: data['Office Phone #2'],
    companyEmail: data['Company Email'],
    membershipType: data['Membership Type'],
    rdcCertificate: data['Registered Data Controller Certificate'],
    certificateExpiryDate: data['Certificate Expiry Date'],
  };

  await memberDetailsPage.fillMemberDetailsForm(formData);
});

When('I click the Next button on the company details page', async ({ memberDetailsPage }) => {
  await memberDetailsPage.clickNext();
});

// ===== ADDITIONAL MEMBER DETAILS STEPS =====

When('I fill in member details with:', async ({ memberDetailsPage, entityType }, dataTable) => {
  console.log(`📝 Filling member details for ${entityType} entity`);

  const data = dataTable.rowsHash();

  // Convert data table to the format expected by the page object
  const formData = {
    companyTRN: data['Company TRN'],
    branchNumber: data['Branch Number'],
    fullNameOfOrganization: data['Full Name of Organization or Company'],
    abbreviatedCompanyName: data['Abbreviated or Shortened Company Name'],
    organizationType: data['Organization Type'],
    classification: data['Classification'],
    officePhone: data['Office Phone'],
    officePhone2: data['Office Phone #2'],
    companyEmail: data['Company Email'],
    membershipType: data['Membership Type'],
    rdcCertificate: data['Registered Data Controller Certificate'],
    certificateExpiryDate: data['Certificate Expiry Date'],
  };

  await memberDetailsPage.fillMemberDetailsForm(formData);
});

When('I fill in address details with:', async ({ memberDetailsPage, entityType }, dataTable) => {
  console.log(`📝 Filling address details for ${entityType} entity`);

  const data = dataTable.rowsHash();

  // Handle address fields
  const addressData = {
    primaryCountry: data['Primary Country'],
    primaryState: data['Primary State/Outlying Area/District'],
    primaryStreetNumber: data['Primary Street Number'],
    primaryStreetName: data['Primary Street Name'],
    primaryApartmentSuite: data['Primary Apartment/Suite/Location Name'],
    primaryCityTown: data['Primary City/Town'],
    primaryPostalCode: data['Primary Postal/Zip Code'],
    primaryPOBox: data['Primary PO Box Number'],
    primaryPostOffice: data['Primary Post Office/Postal Region'],
  };

  await memberDetailsPage.fillAddressDetails(addressData);
});

// Note: "I should see the Company Registration form" step is defined in company-registration-steps.ts

Then('the member details form should be completed', async ({ memberDetailsPage }) => {
  await memberDetailsPage.verifyFormCompleted();
});

// ===== INDIVIDUAL FIELD STEPS (for more granular testing) =====

When('I fill in company TRN {string}', async ({ memberDetailsPage }, trn: string) => {
  await memberDetailsPage.fillCompanyTRN(trn);
});

When('I fill in organization name {string}', async ({ memberDetailsPage }, orgName: string) => {
  await memberDetailsPage.fillFullOrganizationName(orgName);
});

When('I select organization type {string}', async ({ memberDetailsPage }, orgType: string) => {
  await memberDetailsPage.selectOrganizationType(orgType);
});

When('I select classification {string}', async ({ memberDetailsPage }, classification: string) => {
  await memberDetailsPage.selectClassification(classification);
});

When('I fill in office phone {string}', async ({ memberDetailsPage }, phone: string) => {
  await memberDetailsPage.fillOfficePhone(phone);
});

When('I fill in company email {string}', async ({ memberDetailsPage }, email: string) => {
  await memberDetailsPage.fillCompanyEmail(email);
});