/**
 * Membership Fixtures - Entity-Aware Test Automation
 * 
 * This file provides automatic dependency injection for membership tests.
 * It automatically detects entity type from test tags and provides pre-configured
 * page objects with the correct locators and behavior.
 * 
 * MAGIC FEATURES:
 * ===============
 * - Automatic entity type detection from @local-entity / @foreign-entity tags
 * - Pre-configured page objects with correct locators
 * - Clean step definitions (no manual setup required)
 * - Type-safe dependency injection
 * 
 * USAGE IN STEP DEFINITIONS:
 * ==========================
 * Given('I am on the member details page', async ({ memberDetailsPage }) => {
 *   await memberDetailsPage.goto(); // Already configured for correct entity!
 * });
 */

import { test as base } from 'playwright-bdd';
import { getEntityTypeFromTags, type EntityType } from '../config';

// Import page objects (we'll add these as we create them)
import { MembershipAgreementPage } from '../pages/2-membership-agreement-page';
import { MemberDetailsPage } from '../pages/3-member-details-page';
import { CompanyRegistrationPage } from '../pages/4-company-registration-page';
import { PrimaryContactPage } from '../pages/5-primary-contact-page';
import { LocalRepresentativePage } from '../pages/6-local-representative-page';
import { CompanyRepresentativePage } from '../pages/7-company-representative-page';
import { UserAccountsPage } from '../pages/8-user-accounts-page';
import { DataProtectionPage } from '../pages/9-data-protection-page';
import { ReviewSubmitPage } from '../pages/10-review-submit-page';

/**
 * Membership-specific fixtures type definition
 * Add new page objects here as you create them
 */
type MembershipFixtures = {
  // Core entity information
  entityType: EntityType;
  
  // Page objects (uncomment as you create the page classes)
  membershipAgreementPage: MembershipAgreementPage;
  memberDetailsPage: MemberDetailsPage;
  companyRegistrationPage: CompanyRegistrationPage;
  primaryContactPage: PrimaryContactPage;
  localRepresentativePage: LocalRepresentativePage;
  companyRepresentativePage: CompanyRepresentativePage;
  userAccountsPage: UserAccountsPage;
  dataProtectionPage: DataProtectionPage;
  reviewSubmitPage: ReviewSubmitPage;
  
  // Utility fixtures
  testContext: {
    entityType: EntityType;
    testName: string;
    tags: string[];
  };
};

/**
 * Extended test with membership-specific fixtures
 * This is the magic that makes everything work automatically!
 */
export const test = base.extend<MembershipFixtures>({
  /**
   * Automatically determine entity type from test tags
   * This runs before every test and sets up the entity context
   */
  entityType: async ({ }, use, testInfo) => {
    // Extract tags from the current test
    const tags = testInfo.tags || [];
    
    // Use our entity detection logic
    const entityType = getEntityTypeFromTags(tags);
    
    console.log(`🎯 Test Entity Type: ${entityType} (Tags: ${tags.join(', ')})`);
    
    // Provide the entity type to other fixtures and step definitions
    await use(entityType);
  },

  /**
   * Test context information for debugging and logging
   */
  testContext: async ({ entityType }, use, testInfo) => {
    const context = {
      entityType,
      testName: testInfo.title,
      tags: testInfo.tags || []
    };
    
    console.log(`📋 Test Context:`, context);
    await use(context);
  },

  /**
   * Membership Agreement Page - Automatically configured for entity type
   */
  membershipAgreementPage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating MembershipAgreementPage for ${entityType} entity`);
    const membershipAgreementPage = new MembershipAgreementPage(page, entityType);
    await use(membershipAgreementPage);
  },

  /**
   * Member Details Page - Automatically configured for entity type
   */
  memberDetailsPage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating MemberDetailsPage for ${entityType} entity`);
    const memberDetailsPage = new MemberDetailsPage(page, entityType);
    await use(memberDetailsPage);
  },

  /**
   * Company Registration Page - Automatically configured for entity type
   */
  companyRegistrationPage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating CompanyRegistrationPage for ${entityType} entity`);
    const companyRegistrationPage = new CompanyRegistrationPage(page, entityType);
    await use(companyRegistrationPage);
  },

  /**
   * Primary Contact Page - Automatically configured for entity type
   */
  primaryContactPage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating PrimaryContactPage for ${entityType} entity`);
    const primaryContactPage = new PrimaryContactPage(page, entityType);
    await use(primaryContactPage);
  },

  /**
   * Local Representative Page - Automatically configured for entity type
   */
  localRepresentativePage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating LocalRepresentativePage for ${entityType} entity`);
    const localRepresentativePage = new LocalRepresentativePage(page, entityType);
    await use(localRepresentativePage);
  },

  /**
   * Company Representative Page - Automatically configured for entity type
   */
  companyRepresentativePage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating CompanyRepresentativePage for ${entityType} entity`);
    const companyRepresentativePage = new CompanyRepresentativePage(page, entityType);
    await use(companyRepresentativePage);
  },

  /**
   * User Accounts Page - Automatically configured for entity type
   */
  userAccountsPage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating UserAccountsPage for ${entityType} entity`);
    const userAccountsPage = new UserAccountsPage(page, entityType);
    await use(userAccountsPage);
  },

  /**
   * Data Protection Page - Automatically configured for entity type
   */
  dataProtectionPage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating DataProtectionPage for ${entityType} entity`);
    const dataProtectionPage = new DataProtectionPage(page, entityType);
    await use(dataProtectionPage);
  },

  /**
   * Review Submit Page - Automatically configured for entity type
   */
  reviewSubmitPage: async ({ page, entityType }, use) => {
    console.log(`🏗️  Creating ReviewSubmitPage for ${entityType} entity`);
    const reviewSubmitPage = new ReviewSubmitPage(page, entityType);
    await use(reviewSubmitPage);
  },

  /**
   * Primary Contact Page - Automatically configured for entity type
   * Uncomment when you create the PrimaryContactPage class
   */
  // primaryContactPage: async ({ page, entityType }, use) => {
  //   console.log(`🏗️  Creating PrimaryContactPage for ${entityType} entity`);
  //   const primaryContactPage = new PrimaryContactPage(page, entityType);
  //   await use(primaryContactPage);
  // },

  /**
   * Review Submit Page - Automatically configured for entity type
   * Uncomment when you create the ReviewSubmitPage class
   */
  // reviewSubmitPage: async ({ page, entityType }, use) => {
  //   console.log(`🏗️  Creating ReviewSubmitPage for ${entityType} entity`);
  //   const reviewSubmitPage = new ReviewSubmitPage(page, entityType);
  //   await use(reviewSubmitPage);
  // },
});

/**
 * Re-export expect for convenience
 */
export { expect } from '@playwright/test';


