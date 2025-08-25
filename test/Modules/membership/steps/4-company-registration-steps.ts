/**
 * Company Registration Step Definitions
 * Uses entity-aware fixtures for automatic locator selection
 */

import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/membership.fixtures';

const { Given, When, Then } = createBdd(test);

// ===== NAVIGATION STEPS =====

Then('I should see the Company Registration form', async ({ companyRegistrationPage }) => {
  await companyRegistrationPage.verifyPageLoaded();
});

// ===== FORM FILLING STEPS =====

When('I fill in the Company Registration form with:', async ({ companyRegistrationPage, entityType }, dataTable) => {
  console.log(`📝 Filling Company Registration form for ${entityType} entity`);

  const data = dataTable.rowsHash();

  // Convert data table to the format expected by the page object
  const formData = {
    companyRegNumber: data['Company Registration Number'],
    dateOfIncorporation: data['Date of Incorporation'],
    nameOfRegistrationAuthority: data['Name of Registration Authority'],
    websiteOfRegistrationAuthority: data['Website of Registration Authority'],
    stateOfIncorporation: data['State/Outlying area/District of Incorporation'],
    // Registrar Address
    registrarAddress: {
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

  await companyRegistrationPage.fillCompanyRegistrationForm(formData);
});

When('I click the Next button on the Company Registration form', async ({ companyRegistrationPage }) => {
  await companyRegistrationPage.clickNext();
});

// ===== INDIVIDUAL FIELD STEPS =====

When('I fill in company name {string}', async ({ companyRegistrationPage }, companyName: string) => {
  await companyRegistrationPage.fillCompanyName(companyName);
});

When('I fill in registration number {string}', async ({ companyRegistrationPage }, regNumber: string) => {
  await companyRegistrationPage.fillRegistrationNumber(regNumber);
});

When('I select country of incorporation {string}', async ({ companyRegistrationPage }, country: string) => {
  await companyRegistrationPage.selectCountryOfIncorporation(country);
});

When('I fill in date of incorporation {string}', async ({ companyRegistrationPage }, date: string) => {
  await companyRegistrationPage.fillDateOfIncorporation(date);
});

// ===== ENTITY-AWARE STEPS =====

When('I skip the Company Registration form for local entity', async ({ companyRegistrationPage }) => {
  await companyRegistrationPage.skipForLocalEntity();
});

// ===== VERIFICATION STEPS =====

Then('the company registration form should be completed', async ({ companyRegistrationPage }) => {
  await companyRegistrationPage.verifyFormCompleted();
});