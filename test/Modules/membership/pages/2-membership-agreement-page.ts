/**
 * Membership Agreement Page Object
 * Entity-aware page object for membership agreement acceptance and country selection
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class MembershipAgreementPage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('membershipAgreement', entityType);
    console.log(`🏗️  MembershipAgreementPage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    await this.page.waitForSelector(this.locators.pageTitle);
    console.log(`✅ Membership Agreement page loaded for ${this.entityType} entity`);
  }

  async clickNext() {
    await this.page.click(this.locators.nextButton);
    console.log(`➡️  Clicked Next button (${this.entityType} entity)`);
  }

  // ===== FORM INTERACTION METHODS =====

  async acceptTerms() {
    await this.page.check(this.locators.acceptCheckbox);
    console.log(`✅ Accepted membership agreement terms (${this.entityType} entity)`);
  }

  async selectCountryOfRegistration(country: string) {
    if (this.entityType === 'foreign') {
      await this.page.selectOption(this.locators.countryOfRegistrationSelect, country);
      console.log(`🌍 Selected country of registration: ${country} (${this.entityType} entity)`);
    } else {
      // For local entities, country might be pre-selected or handled differently
      console.log(`ℹ️  Country selection skipped for ${this.entityType} entity`);
    }
  }

  // ===== WORKFLOW METHODS =====

  async completeMembershipAgreement(countryOfRegistration?: string) {
    console.log(`🎯 Completing membership agreement for ${this.entityType} entity`);

    await this.acceptTerms();

    if (countryOfRegistration && this.entityType === 'foreign') {
      await this.selectCountryOfRegistration(countryOfRegistration);
    }

    console.log(`✅ Membership agreement completed for ${this.entityType} entity`);
  }
}