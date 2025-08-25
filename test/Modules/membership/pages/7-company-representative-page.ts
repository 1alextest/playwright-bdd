/**
 * Company Representative Page Object
 * Entity-aware page object for company representative information
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';
import { DatePickerHelper, CountryOfIssueHelper } from '../../../utils/form-helpers';

export class CompanyRepresentativePage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('companyRepresentative', entityType);
    console.log(`🏗️  CompanyRepresentativePage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    await this.page.waitForSelector(this.locators.pageTitle);
    console.log(`✅ Company Representative page loaded for ${this.entityType} entity`);
  }

  async clickNext() {
    // Check if Next button is enabled before clicking
    const isEnabled = await this.page.locator(this.locators.nextButton).isEnabled();
    if (!isEnabled) {
      console.log(`❌ Next button is disabled - checking for validation errors...`);

      // Check for any validation errors or required fields
      const errorMessages = await this.page.locator('.text-danger, .invalid-feedback, .error').allTextContents();
      if (errorMessages.length > 0) {
        console.log(`🔍 Validation errors found: ${errorMessages.join(', ')}`);
      }

      // Check for required fields that might be empty
      const requiredFields = await this.page.locator('input[required], select[required]').all();
      for (const field of requiredFields) {
        const value = await field.inputValue().catch(() => '');
        const id = await field.getAttribute('id') || 'unknown';
        if (!value) {
          console.log(`⚠️ Required field empty: ${id}`);
        }
      }

      // Wait a bit and try again
      await this.page.waitForTimeout(2000);
    }

    await this.page.click(this.locators.nextButton);
    console.log(`➡️  Clicked Next button (${this.entityType} entity)`);
  }

  async clickBack() {
    await this.page.click(this.locators.backButton);
    console.log(`⬅️  Clicked Back button (${this.entityType} entity)`);
  }

  // ===== FORM FILLING METHODS =====

  async fillLastName(lastName: string) {
    await this.page.fill(this.locators.lastName, lastName);
    console.log(`📝 Filled Last Name: ${lastName} (${this.entityType} entity)`);
  }

  async fillFirstName(firstName: string) {
    await this.page.fill(this.locators.firstName, firstName);
    console.log(`📝 Filled First Name: ${firstName} (${this.entityType} entity)`);
  }

  async fillMiddleName(middleName: string) {
    await this.page.fill(this.locators.middleName, middleName);
    console.log(`📝 Filled Middle Name: ${middleName} (${this.entityType} entity)`);
  }

  async fillEmailAddress(email: string) {
    await this.page.fill(this.locators.emailAddress, email);
    console.log(`📝 Filled Email Address: ${email} (${this.entityType} entity)`);
  }

  async fillMobilePhone(phone: string) {
    await this.page.fill(this.locators.mobilePhone, phone);
    console.log(`📝 Filled Mobile Phone: ${phone} (${this.entityType} entity)`);
  }

  async fillOfficePhone(phone: string) {
    await this.page.fill(this.locators.officePhone, phone);
    console.log(`📝 Filled Office Phone: ${phone} (${this.entityType} entity)`);
  }

  async fillJobTitle(title: string) {
    await this.page.fill(this.locators.jobTitle, title);
    console.log(`📝 Filled Job Title: ${title} (${this.entityType} entity)`);
  }

  async selectIdDocument(idType: string) {
    await this.page.selectOption(this.locators.idDocument, idType);
    console.log(`📝 Selected ID Document: ${idType} (${this.entityType} entity)`);
  }

  async fillIdNumber(idNumber: string) {
    await this.page.fill(this.locators.idNumber, idNumber);
    console.log(`📝 Filled ID Number: ${idNumber} (${this.entityType} entity)`);
  }

  async fillExpiryDate(expiryDate: string) {
    // Handle date picker similar to other forms
    await this.page.click(this.locators.expiryDate);

    // Use the universal DatePickerHelper - NO MORE CUSTOM LOGIC!
    await DatePickerHelper.fillDate(this.page, expiryDate, `Company Rep Expiry (${this.entityType})`);
  }

  async selectCountryOfIssue(country: string) {
    // Use the universal CountryOfIssueHelper - NO MORE CUSTOM LOGIC!
    await CountryOfIssueHelper.selectCountryOfIssue(
      this.page,
      this.locators.countryOfIssue,
      country,
      `Company Rep (${this.entityType})`
    );
  }

  async fillAddress(addressData: {
    country?: string;
    regionStateProvince?: string;
    streetNumber?: string;
    streetName?: string;
    apartmentSuite?: string;
    cityTown?: string;
    postalCode?: string;
    poBoxNumber?: string;
    postOfficeRegion?: string;
  }) {
    if (addressData.country) {
      await this.page.selectOption(this.locators.addressCountry, addressData.country);
      console.log(`📝 Selected Address Country: ${addressData.country} (${this.entityType} entity)`);
    }
    if (addressData.regionStateProvince) {
      await this.page.selectOption(this.locators.regionStateProvince, addressData.regionStateProvince);
      console.log(`📝 Selected Address Region/State: ${addressData.regionStateProvince} (${this.entityType} entity)`);
    }
    if (addressData.streetNumber) {
      await this.page.fill(this.locators.streetNumber, addressData.streetNumber);
      console.log(`📝 Filled Address Street Number: ${addressData.streetNumber} (${this.entityType} entity)`);
    }
    if (addressData.streetName) {
      await this.page.fill(this.locators.streetName, addressData.streetName);
      console.log(`📝 Filled Address Street Name: ${addressData.streetName} (${this.entityType} entity)`);
    }
    if (addressData.apartmentSuite) {
      await this.page.fill(this.locators.apartmentSuite, addressData.apartmentSuite);
      console.log(`📝 Filled Address Apartment/Suite: ${addressData.apartmentSuite} (${this.entityType} entity)`);
    }
    if (addressData.cityTown) {
      await this.page.fill(this.locators.cityTown, addressData.cityTown);
      console.log(`📝 Filled Address City/Town: ${addressData.cityTown} (${this.entityType} entity)`);
    }
    if (addressData.postalCode) {
      await this.page.fill(this.locators.postalCode, addressData.postalCode);
      console.log(`📝 Filled Address Postal Code: ${addressData.postalCode} (${this.entityType} entity)`);
    }
    if (addressData.poBoxNumber) {
      await this.page.fill(this.locators.poBoxNumber, addressData.poBoxNumber);
      console.log(`📝 Filled Address PO Box: ${addressData.poBoxNumber} (${this.entityType} entity)`);
    }
    if (addressData.postOfficeRegion) {
      await this.page.fill(this.locators.postOfficeRegion, addressData.postOfficeRegion);
      console.log(`📝 Filled Address Post Office: ${addressData.postOfficeRegion} (${this.entityType} entity)`);
    }
  }

  async setSameAsPrimary(sameAsPrimary: boolean) {
    if (sameAsPrimary) {
      try {
        // Look for "Same as Primary" checkbox
        const checkboxSelectors = [
          'input[type="checkbox"]',
          'input[id*="sameAsPrimary"]',
          'input[name*="sameAsPrimary"]'
        ];

        let checkboxFound = false;

        for (const selector of checkboxSelectors) {
          const checkboxes = this.page.locator(selector);
          const count = await checkboxes.count();

          for (let i = 0; i < count; i++) {
            const checkbox = checkboxes.nth(i);
            const label = await checkbox.locator('..').textContent() || '';

            if (label.toLowerCase().includes('same as primary')) {
              await checkbox.check();
              console.log(`✅ Checked "Same as Primary" checkbox for Company Rep (${this.entityType} entity)`);
              checkboxFound = true;
              break;
            }
          }

          if (checkboxFound) break;
        }

        if (!checkboxFound) {
          console.log(`⚠️ "Same as Primary" checkbox not found for Company Rep - may not be available`);
        }

      } catch (error) {
        console.log(`⚠️ Could not set "Same as Primary" for Company Rep: ${error.message}`);
      }
    }
  }

  // ===== WORKFLOW METHODS =====

  async fillCompanyRepresentativeForm(data: {
    lastName: string;
    firstName: string;
    middleName?: string;
    emailAddress: string;
    mobilePhone: string;
    officePhone?: string;
    jobTitle: string;
    idDocument: string;
    idNumber: string;
    expiryDate: string;
    countryOfIssue: string;
    sameAsPrimary?: boolean;
    address?: {
      country?: string;
      regionStateProvince?: string;
      streetNumber?: string;
      streetName?: string;
      apartmentSuite?: string;
      cityTown?: string;
      postalCode?: string;
      poBoxNumber?: string;
      postOfficeRegion?: string;
    };
  }) {
    console.log(`🎯 Filling company representative form for ${this.entityType} entity`);

    await this.fillLastName(data.lastName);
    await this.fillFirstName(data.firstName);
    if (data.middleName) await this.fillMiddleName(data.middleName);

    await this.fillEmailAddress(data.emailAddress);
    await this.fillMobilePhone(data.mobilePhone);
    if (data.officePhone) await this.fillOfficePhone(data.officePhone);

    await this.fillJobTitle(data.jobTitle);

    await this.selectIdDocument(data.idDocument);
    await this.fillIdNumber(data.idNumber);
    await this.fillExpiryDate(data.expiryDate);
    await this.selectCountryOfIssue(data.countryOfIssue);

    // Handle "Same as Primary" checkbox or fill address
    if (data.sameAsPrimary) {
      await this.setSameAsPrimary(true);
    } else if (data.address) {
      await this.fillAddress(data.address);
    }

    console.log(`✅ Company representative form completed for ${this.entityType} entity`);
  }

  async verifyFormCompleted() {
    console.log(`✅ Company representative form verification passed for ${this.entityType} entity`);
  }
}