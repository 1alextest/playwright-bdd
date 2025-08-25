/**
 * Data Protection Step Definitions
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
    console.log(`✅ Email utilities loaded successfully for Data Protection form`);
  }
}

const { Given, When, Then } = createBdd(test);

// ===== NAVIGATION STEPS =====

Then('I should see the Data Protection form', async ({ dataProtectionPage }) => {
  await dataProtectionPage.verifyPageLoaded();
});

// ===== FORM FILLING STEPS =====

When('I fill in the Data Protection form with:', async ({ dataProtectionPage, entityType }, dataTable) => {
  console.log(`📝 Filling Data Protection form for ${entityType} entity`);

  const data = dataTable.rowsHash();

  // Convert data table to the format expected by the page object
  const formData = {
    membershipType: data['Membership Type'],
    dataCustodianRole: data['Data Custodian Role'],
    dataConsumerRole: data['Data Consumer Role'],
    dataProtectionOfficer: data['Data Protection Officer'],
    dpoEmail: data['DPO Email'],
    dpoPhone: data['DPO Phone'],
  };

  await dataProtectionPage.fillDataProtectionForm(formData);
});

When('I accept all data protection terms', async ({ dataProtectionPage }) => {
  await dataProtectionPage.acceptAllTerms();
});

When('I click the Next button on the Data Protection form', async ({ dataProtectionPage }) => {
  await dataProtectionPage.clickNext();
});

When('I click the Next button on the data protection information page', async ({ dataProtectionPage }) => {
  await dataProtectionPage.clickNext();
});

Then('I should see the data protection information form', async ({ dataProtectionPage }) => {
  await dataProtectionPage.verifyPageLoaded();
});

When('I select {string}', async ({ dataProtectionPage }, option: string) => {
  // Handle data protection officer/office selection
  if (option.includes('data protection officer') || option.includes('data protection office')) {
    console.log(`🎯 Selecting data protection option: "${option}"`);
    await dataProtectionPage.selectDataProtectionOfficer(option);
  } else {
    console.log(`⚠️ Unhandled selection option: "${option}"`);
  }
});

// ===== ADDITIONAL DATA PROTECTION STEPS =====

When('I select {string} for data protection officer', async ({ dataProtectionPage }, option: string) => {
  await dataProtectionPage.selectDataProtectionOfficer(option);
  console.log(`📝 Selected data protection officer option: ${option}`);
});

When('I fill in data protection officer details with:', async ({ dataProtectionPage, entityType }, dataTable) => {
  console.log(`📝 Filling data protection officer details for ${entityType} entity`);

  const data = dataTable.rowsHash();

  const dpoData = {
    dataProtectionOfficer: data['Data Protection Officer'],
    dpoEmail: data['DPO Email'],
    dpoPhone: data['DPO Phone'],
  };

  await dataProtectionPage.fillDataProtectionOfficer(dpoData.dataProtectionOfficer);
  await dataProtectionPage.fillDPOEmail(dpoData.dpoEmail);
  await dataProtectionPage.fillDPOPhone(dpoData.dpoPhone);
});

When('I fill in the data protection office details with:', async ({ dataProtectionPage, entityType }, dataTable) => {
  console.log(`📝 Filling data protection office details for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities
  await loadEmailUtils();

  // Process unique data ([@Unique-email] tags, UUID-based names, and email placeholders)
  console.log(`🆔 Processing unique data and email placeholders in DPO details...`);
  const data = await processUniqueData(rawData);

  // Check if we have in-house DPO data
  if (data['In-house DPO Full Name'] && data['In-house DPO Full Name'].trim() !== '') {
    console.log(`📝 Filling in-house DPO details for ${entityType} entity`);
    await dataProtectionPage.fillInHouseDPODetails({
      fullName: data['In-house DPO Full Name'],
      trn: data['In-house DPO TRN'],
      email: data['In-house DPO Email'],
      phone: data['In-house DPO Phone'],
    });
  }

  // Check if we have external DPO data
  if (data['External DPO Full Name'] && data['External DPO Full Name'].trim() !== '') {
    console.log(`📝 Filling external DPO details for ${entityType} entity`);
    await dataProtectionPage.fillExternalDPODetails({
      fullName: data['External DPO Full Name'],
      trn: data['External DPO TRN'],
      branch: data['External DPO Branch'],
      email: data['External DPO Email'],
      phone: data['External DPO Phone'],
    });
  }

  console.log(`✅ Data protection office details completed for ${entityType} entity`);
});

// ===== INDIVIDUAL FIELD STEPS =====

When('I select membership type {string}', async ({ dataProtectionPage }, membershipType: string) => {
  await dataProtectionPage.selectMembershipType(membershipType);
});

When('I select data custodian role {string}', async ({ dataProtectionPage }, role: string) => {
  await dataProtectionPage.selectDataCustodianRole(role);
});

When('I select data consumer role {string}', async ({ dataProtectionPage }, role: string) => {
  await dataProtectionPage.selectDataConsumerRole(role);
});

When('I fill in data protection officer {string}', async ({ dataProtectionPage }, officer: string) => {
  await dataProtectionPage.fillDataProtectionOfficer(officer);
});

When('I fill in DPO email {string}', async ({ dataProtectionPage }, email: string) => {
  await dataProtectionPage.fillDPOEmail(email);
});

// ===== TERMS ACCEPTANCE STEPS =====

When('I accept the privacy policy', async ({ dataProtectionPage }) => {
  await dataProtectionPage.acceptPrivacyPolicy();
});

When('I accept the data processing terms', async ({ dataProtectionPage }) => {
  await dataProtectionPage.acceptDataProcessingTerms();
});

When('I accept GDPR compliance', async ({ dataProtectionPage }) => {
  await dataProtectionPage.acceptGDPRCompliance();
});

// ===== VERIFICATION STEPS =====

Then('the data protection form should be completed', async ({ dataProtectionPage }) => {
  await dataProtectionPage.verifyFormCompleted();
});

When('I fill in the external data protection office details with:', async ({ dataProtectionPage, entityType }, dataTable) => {
  console.log(`📝 Filling external data protection office details for ${entityType} entity`);

  const rawData = dataTable.rowsHash();

  // Load email utilities
  await loadEmailUtils();

  // Process unique data ([@Unique-email] tags, UUID-based names, and email placeholders)
  console.log(`🆔 Processing unique data and email placeholders in external DPO details...`);
  const data = await processUniqueData(rawData);

  // Fill in external DPO details
  if (data['Full Name']) {
    await dataProtectionPage.fillExternalDPOFullName(data['Full Name']);
  }

  if (data['TRN']) {
    await dataProtectionPage.fillExternalDPOTRN(data['TRN']);
  }

  if (data['Branch']) {
    await dataProtectionPage.fillExternalDPOBranch(data['Branch']);
  }

  if (data['Email Address']) {
    await dataProtectionPage.fillExternalDPOEmail(data['Email Address']);
  }

  if (data['Phone Number']) {
    await dataProtectionPage.fillExternalDPOPhone(data['Phone Number']);
  }

  console.log(`✅ External data protection office details completed for ${entityType} entity`);
});