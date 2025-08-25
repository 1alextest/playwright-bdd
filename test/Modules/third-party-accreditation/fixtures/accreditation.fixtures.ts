import { test as base } from 'playwright-bdd';
import { CompanyInformationPage } from '../pages/CompanyInformationPage';
import { DocumentSubmissionPage } from '../pages/DocumentSubmissionPage';
import { AccreditationEntityType, getAccreditationEntityTypeFromTags } from '../config/entity-types';

/**
 * Third-party accreditation specific fixtures for Playwright BDD
 * Automatically provides page objects with correct entity type
 */
type AccreditationFixtures = {
  accreditationEntityType: AccreditationEntityType;
  companyInformationPage: CompanyInformationPage;
  documentSubmissionPage: DocumentSubmissionPage;
};

export const test = base.extend<AccreditationFixtures>({
  /**
   * Automatically determine accreditation entity type from test tags
   */
  accreditationEntityType: async ({ }, use, testInfo) => {
    // Extract entity type from test tags
    const tags = testInfo.tags || [];
    const entityType: AccreditationEntityType = getAccreditationEntityTypeFromTags(tags);
    
    console.log(`Accreditation test running with entity type: ${entityType}`);
    await use(entityType);
  },

  /**
   * Company Information Page with automatic entity type injection
   */
  companyInformationPage: async ({ page, accreditationEntityType }, use) => {
    const companyInformationPage = new CompanyInformationPage(page, accreditationEntityType);
    await use(companyInformationPage);
  },

  /**
   * Document Submission Page with automatic entity type injection
   */
  documentSubmissionPage: async ({ page, accreditationEntityType }, use) => {
    const documentSubmissionPage = new DocumentSubmissionPage(page, accreditationEntityType);
    await use(documentSubmissionPage);
  },
});

export { expect } from '@playwright/test';
