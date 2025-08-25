import { Given, When, Then } from 'playwright-bdd/decorators';
import { test, expect } from '../fixtures/accreditation.fixtures';

/**
 * Step definitions for Company Information page in Third-Party Accreditation
 * Uses entity-aware locators for different business types
 */

Given('I am on the company information page', async ({ companyInformationPage }) => {
  await companyInformationPage.goto();
});

Given('the company information page is loaded', async ({ companyInformationPage }) => {
  await companyInformationPage.verifyPageLoaded();
});

When('I fill in basic company information', async ({ companyInformationPage, accreditationEntityType }) => {
  const companyData = {
    name: `Test ${accreditationEntityType === 'incorporated-company' ? 'Corporation' : 
           accreditationEntityType === 'partnership' ? 'Partnership' : 'Business'} Ltd`,
    registrationNumber: 'REG123456789',
    establishmentDate: '2020-01-15',
    businessAddress: '123 Business Street, Kingston, Jamaica',
    mailingAddress: 'P.O. Box 123, Kingston, Jamaica',
  };

  await companyInformationPage.fillBasicInformation(companyData);
});

When('I fill in company contact information', async ({ companyInformationPage }) => {
  const contactData = {
    phone: '876-123-4567',
    email: 'contact@testcompany.com',
    website: 'https://www.testcompany.com',
  };

  await companyInformationPage.fillContactInformation(contactData);
});

When('I fill in business details', async ({ companyInformationPage, accreditationEntityType }) => {
  const businessData = {
    description: `A ${accreditationEntityType} engaged in technology services and digital solutions.`,
    numberOfPartners: accreditationEntityType === 'partnership' ? '3' : undefined,
  };

  await companyInformationPage.fillBusinessDetails(businessData);
});

When('I complete the company information form', async ({ companyInformationPage, accreditationEntityType }) => {
  console.log(`Completing company information form for ${accreditationEntityType}`);

  const companyData = {
    name: `Test ${accreditationEntityType === 'incorporated-company' ? 'Corporation' : 
           accreditationEntityType === 'partnership' ? 'Partnership' : 'Business'} Ltd`,
    registrationNumber: 'REG123456789',
    establishmentDate: '2020-01-15',
    businessAddress: '123 Business Street, Kingston, Jamaica',
    mailingAddress: 'P.O. Box 123, Kingston, Jamaica',
    phone: '876-123-4567',
    email: 'contact@testcompany.com',
    website: 'https://www.testcompany.com',
    description: `A ${accreditationEntityType} engaged in technology services and digital solutions.`,
    numberOfPartners: accreditationEntityType === 'partnership' ? '3' : undefined,
  };

  await companyInformationPage.completeForm(companyData);
});

When('I click next on company information page', async ({ companyInformationPage }) => {
  await companyInformationPage.clickNext();
});

When('I click back on company information page', async ({ companyInformationPage }) => {
  await companyInformationPage.clickBack();
});

Then('the company information form should be completed', async ({ companyInformationPage }) => {
  await companyInformationPage.verifyFormCompleted();
});

Then('I should see the company information page title', async ({ companyInformationPage }) => {
  await companyInformationPage.verifyPageLoaded();
});

// Entity-specific steps
When('I fill in company name {string}', async ({ companyInformationPage }, name: string) => {
  await companyInformationPage.fillCompanyName(name);
});

When('I fill in registration number {string}', async ({ companyInformationPage }, regNumber: string) => {
  await companyInformationPage.fillRegistrationNumber(regNumber);
});

When('I fill in establishment date {string}', async ({ companyInformationPage }, date: string) => {
  await companyInformationPage.fillEstablishmentDate(date);
});

When('I fill in business address {string}', async ({ companyInformationPage }, address: string) => {
  await companyInformationPage.fillBusinessAddress(address);
});

When('I fill in phone number {string}', async ({ companyInformationPage }, phone: string) => {
  await companyInformationPage.fillPhoneNumber(phone);
});

When('I fill in email address {string}', async ({ companyInformationPage }, email: string) => {
  await companyInformationPage.fillEmailAddress(email);
});

When('I fill in business description {string}', async ({ companyInformationPage }, description: string) => {
  await companyInformationPage.fillBusinessDescription(description);
});

When('I fill in number of partners {string}', async ({ companyInformationPage }, numberOfPartners: string) => {
  await companyInformationPage.fillNumberOfPartners(numberOfPartners);
});

// Verification steps
Then('the entity-specific fields should be visible', async ({ companyInformationPage }) => {
  await companyInformationPage.verifyEntitySpecificFields();
});

Then('the company name field should be visible', async ({ companyInformationPage }) => {
  await companyInformationPage.verifyPageLoaded();
});

Then('the registration number field should be visible', async ({ companyInformationPage }) => {
  await companyInformationPage.verifyPageLoaded();
});

// Debug steps
When('I take a screenshot of company information page', async ({ companyInformationPage }) => {
  await companyInformationPage.takeScreenshot('company-information-debug');
});

// Entity type verification
Then('I should be on the {string} entity company information page', async ({ companyInformationPage, accreditationEntityType }, expectedEntityType: string) => {
  expect(accreditationEntityType).toBe(expectedEntityType);
  await companyInformationPage.verifyPageLoaded();
  await companyInformationPage.verifyEntitySpecificFields();
});
