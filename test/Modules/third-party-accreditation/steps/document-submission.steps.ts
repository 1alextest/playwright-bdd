import { Given, When, Then } from 'playwright-bdd/decorators';
import { test, expect } from '../fixtures/accreditation.fixtures';

/**
 * Step definitions for Document Submission page in Third-Party Accreditation
 * Handles different document requirements based on entity type
 */

Given('I am on the document submission page', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.goto();
});

Given('the document submission page is loaded', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.verifyPageLoaded();
});

When('I upload all required documents', async ({ documentSubmissionPage, accreditationEntityType }) => {
  console.log(`Uploading required documents for ${accreditationEntityType}`);

  // Mock file paths - in real tests, these would be actual test files
  const documentPaths = {
    'certificate-of-incorporation': 'test-files/certificate-of-incorporation.pdf',
    'articles-of-incorporation': 'test-files/articles-of-incorporation.pdf',
    'company-registration': 'test-files/company-registration.pdf',
    'partnership-agreement': 'test-files/partnership-agreement.pdf',
    'business-registration': 'test-files/business-registration.pdf',
    'tax-compliance-certificate': 'test-files/tax-compliance-certificate.pdf',
    'identification-document': 'test-files/identification-document.pdf',
  };

  await documentSubmissionPage.uploadRequiredDocuments(documentPaths);
});

When('I upload incorporated company documents', async ({ documentSubmissionPage, accreditationEntityType }) => {
  if (accreditationEntityType !== 'incorporated-company') {
    throw new Error('This step is only for incorporated companies');
  }

  const documentPaths = {
    certificateOfIncorporation: 'test-files/certificate-of-incorporation.pdf',
    articlesOfIncorporation: 'test-files/articles-of-incorporation.pdf',
    companyRegistration: 'test-files/company-registration.pdf',
    taxComplianceCertificate: 'test-files/tax-compliance-certificate.pdf',
  };

  await documentSubmissionPage.uploadIncorporatedCompanyDocuments(documentPaths);
});

When('I upload partnership documents', async ({ documentSubmissionPage, accreditationEntityType }) => {
  if (accreditationEntityType !== 'partnership') {
    throw new Error('This step is only for partnerships');
  }

  const documentPaths = {
    partnershipAgreement: 'test-files/partnership-agreement.pdf',
    businessRegistration: 'test-files/business-registration.pdf',
    taxComplianceCertificate: 'test-files/tax-compliance-certificate.pdf',
  };

  await documentSubmissionPage.uploadPartnershipDocuments(documentPaths);
});

When('I upload sole proprietorship documents', async ({ documentSubmissionPage, accreditationEntityType }) => {
  if (accreditationEntityType !== 'sole-proprietorship') {
    throw new Error('This step is only for sole proprietorships');
  }

  const documentPaths = {
    businessRegistration: 'test-files/business-registration.pdf',
    taxComplianceCertificate: 'test-files/tax-compliance-certificate.pdf',
    identificationDocument: 'test-files/identification-document.pdf',
  };

  await documentSubmissionPage.uploadSoleProprietorshipDocuments(documentPaths);
});

When('I click upload documents button', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.clickUpload();
});

When('I click next on document submission page', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.clickNext();
});

When('I click back on document submission page', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.clickBack();
});

// Individual document upload steps
When('I upload certificate of incorporation {string}', async ({ documentSubmissionPage }, filePath: string) => {
  await documentSubmissionPage.uploadCertificateOfIncorporation(filePath);
});

When('I upload articles of incorporation {string}', async ({ documentSubmissionPage }, filePath: string) => {
  await documentSubmissionPage.uploadArticlesOfIncorporation(filePath);
});

When('I upload company registration {string}', async ({ documentSubmissionPage }, filePath: string) => {
  await documentSubmissionPage.uploadCompanyRegistration(filePath);
});

When('I upload partnership agreement {string}', async ({ documentSubmissionPage }, filePath: string) => {
  await documentSubmissionPage.uploadPartnershipAgreement(filePath);
});

When('I upload business registration {string}', async ({ documentSubmissionPage }, filePath: string) => {
  await documentSubmissionPage.uploadBusinessRegistration(filePath);
});

When('I upload tax compliance certificate {string}', async ({ documentSubmissionPage }, filePath: string) => {
  await documentSubmissionPage.uploadTaxComplianceCertificate(filePath);
});

When('I upload identification document {string}', async ({ documentSubmissionPage }, filePath: string) => {
  await documentSubmissionPage.uploadIdentificationDocument(filePath);
});

// Verification steps
Then('all required documents should be uploaded', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.verifyAllRequiredDocumentsUploaded();
});

Then('the upload button should be visible', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.verifyUploadButtonVisible();
});

Then('I should see the document submission page title', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.verifyPageLoaded();
});

Then('the {string} document should be uploaded', async ({ documentSubmissionPage }, documentType: string) => {
  await documentSubmissionPage.verifyDocumentUploaded(documentType);
});

// Entity-specific verification
Then('I should see the required documents for {string}', async ({ documentSubmissionPage, accreditationEntityType }, expectedEntityType: string) => {
  expect(accreditationEntityType).toBe(expectedEntityType);
  
  const requiredDocs = await documentSubmissionPage.getRequiredDocuments();
  console.log(`Required documents for ${expectedEntityType}:`, requiredDocs);
  
  expect(requiredDocs.length).toBeGreaterThan(0);
});

// Debug steps
When('I take a screenshot of document submission page', async ({ documentSubmissionPage }) => {
  await documentSubmissionPage.takeScreenshot('document-submission-debug');
});

// Get required documents for entity type
Then('I should see {int} required documents', async ({ documentSubmissionPage }, expectedCount: number) => {
  const requiredDocs = await documentSubmissionPage.getRequiredDocuments();
  expect(requiredDocs.length).toBe(expectedCount);
});
