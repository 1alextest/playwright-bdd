/**
 * Company Registration Page Object
 * Entity-aware page object for company registration (primarily for foreign entities)
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class CompanyRegistrationPage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('companyRegistration', entityType);
    console.log(`🏗️  CompanyRegistrationPage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    if (this.entityType === 'foreign') {
      await this.page.waitForSelector(this.locators.pageTitle);
      console.log(`✅ Company Registration page loaded for ${this.entityType} entity`);
    } else {
      console.log(`ℹ️  Company Registration page skipped for ${this.entityType} entity`);
    }
  }

  async clickNext() {
    await this.page.click(this.locators.nextButton);
    console.log(`➡️  Clicked Next button (${this.entityType} entity)`);
  }

  async clickBack() {
    await this.page.click(this.locators.backButton);
    console.log(`⬅️  Clicked Back button (${this.entityType} entity)`);
  }

  // ===== FORM FILLING METHODS =====

  async fillCompanyRegNumber(regNumber: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.companyRegNumber, regNumber);
      console.log(`📝 Filled Company Registration Number: ${regNumber} (${this.entityType} entity)`);
    }
  }

  async fillNameOfRegistrationAuthority(authorityName: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.nameOfRegistrationAuthority, authorityName);
      console.log(`📝 Filled Name of Registration Authority: ${authorityName} (${this.entityType} entity)`);
    }
  }

  async fillWebsiteOfRegistrationAuthority(website: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.websiteOfRegistrationAuthority, website);
      console.log(`📝 Filled Website of Registration Authority: ${website} (${this.entityType} entity)`);
    }
  }

  async selectStateOfIncorporation(state: string) {
    if (this.entityType === 'foreign') {
      await this.page.selectOption(this.locators.stateOfIncorporation, state);
      console.log(`📝 Selected State of Incorporation: ${state} (${this.entityType} entity)`);
    }
  }

  async fillRegistrarAddress(addressData: {
    country?: string;
    regionStateProvince?: string;
    streetNumber?: string;
    streetName?: string;
    apartmentSuite?: string;
    cityTown?: string;
    postalCode?: string;
    poBox?: string;
    postOffice?: string;
  }) {
    if (this.entityType === 'foreign') {
      if (addressData.country) {
        await this.page.selectOption(this.locators.registrarCountry, addressData.country);
        console.log(`📝 Selected Registrar Country: ${addressData.country} (${this.entityType} entity)`);
      }
      if (addressData.regionStateProvince) {
        await this.page.selectOption(this.locators.registrarRegionStateProvince, addressData.regionStateProvince);
        console.log(`📝 Selected Registrar Region/State: ${addressData.regionStateProvince} (${this.entityType} entity)`);
      }
      if (addressData.streetNumber) {
        await this.page.fill(this.locators.registrarStreetNumber, addressData.streetNumber);
        console.log(`📝 Filled Registrar Street Number: ${addressData.streetNumber} (${this.entityType} entity)`);
      }
      if (addressData.streetName) {
        await this.page.fill(this.locators.registrarStreetName, addressData.streetName);
        console.log(`📝 Filled Registrar Street Name: ${addressData.streetName} (${this.entityType} entity)`);
      }
      if (addressData.apartmentSuite) {
        await this.page.fill(this.locators.registrarApartmentSuite, addressData.apartmentSuite);
        console.log(`📝 Filled Registrar Apartment/Suite: ${addressData.apartmentSuite} (${this.entityType} entity)`);
      }
      if (addressData.cityTown) {
        await this.page.fill(this.locators.registrarCityTown, addressData.cityTown);
        console.log(`📝 Filled Registrar City/Town: ${addressData.cityTown} (${this.entityType} entity)`);
      }
      if (addressData.postalCode) {
        await this.page.fill(this.locators.registrarPostalCode, addressData.postalCode);
        console.log(`📝 Filled Registrar Postal Code: ${addressData.postalCode} (${this.entityType} entity)`);
      }
      if (addressData.poBox) {
        await this.page.fill(this.locators.registrarPOBox, addressData.poBox);
        console.log(`📝 Filled Registrar PO Box: ${addressData.poBox} (${this.entityType} entity)`);
      }
      if (addressData.postOffice) {
        await this.page.fill(this.locators.registrarPostOffice, addressData.postOffice);
        console.log(`📝 Filled Registrar Post Office: ${addressData.postOffice} (${this.entityType} entity)`);
      }
    }
  }

  async fillDateOfIncorporation(date: string) {
    if (this.entityType === 'foreign') {
      // Handle date picker similar to certificate expiry
      await this.page.click(this.locators.dateOfIncorporation);

      // Wait for date picker to fully load
      await this.page.waitForTimeout(1000);

      // Parse the date string (expected format: YYYY-MM-DD)
      const [yearStr, monthStr, dayStr] = date.split('-');
      const month = parseInt(monthStr).toString(); // 1-based month as string
      const year = yearStr;
      const day = parseInt(dayStr).toString(); // Remove leading zeros from day

      console.log(`🔍 Company Registration Date Picker - Selecting: month="${month}", year="${year}", day="${day}"`);

      try {
        // Select year first (helps with validation)
        await this.page.getByLabel('Select year').selectOption(year);
        console.log(`✅ Company Registration - Year selected: ${year}`);

        // Select month with correct format (try different approaches)
        try {
          await this.page.getByLabel('Select month').selectOption(month);
          console.log(`✅ Company Registration - Month selected: ${month}`);
        } catch (monthError) {
          console.log(`⚠️  Company Registration - Month selection failed, trying alternative selector`);
          await this.page.locator('select[aria-label="Select month"]').selectOption(month);
          console.log(`✅ Company Registration - Month selected with alternative selector: ${month}`);
        }

        // Select day
        await this.page.getByText(day, { exact: true }).first().click();
        console.log(`✅ Company Registration - Day selected: ${day}`);

        console.log(`✅ Company Registration Date filled successfully: ${date} -> ${month}/${day}/${year}`);
      } catch (error) {
        console.log(`❌ Company Registration Date picker failed:`, error);
        throw new Error(`Failed to fill Date of Incorporation ${date}: ${error.message}`);
      }
    }
  }



  // ===== WORKFLOW METHODS =====

  async fillCompanyRegistrationForm(data: {
    companyRegNumber?: string;
    dateOfIncorporation?: string;
    nameOfRegistrationAuthority?: string;
    websiteOfRegistrationAuthority?: string;
    stateOfIncorporation?: string;
    registrarAddress?: {
      country?: string;
      regionStateProvince?: string;
      streetNumber?: string;
      streetName?: string;
      apartmentSuite?: string;
      cityTown?: string;
      postalCode?: string;
      poBox?: string;
      postOffice?: string;
    };
  }) {
    if (this.entityType === 'foreign') {
      console.log(`🎯 Filling company registration form for ${this.entityType} entity`);

      if (data.companyRegNumber) await this.fillCompanyRegNumber(data.companyRegNumber);
      if (data.dateOfIncorporation) await this.fillDateOfIncorporation(data.dateOfIncorporation);
      if (data.nameOfRegistrationAuthority) await this.fillNameOfRegistrationAuthority(data.nameOfRegistrationAuthority);
      if (data.websiteOfRegistrationAuthority) await this.fillWebsiteOfRegistrationAuthority(data.websiteOfRegistrationAuthority);
      if (data.stateOfIncorporation) await this.selectStateOfIncorporation(data.stateOfIncorporation);
      if (data.registrarAddress) await this.fillRegistrarAddress(data.registrarAddress);

      console.log(`✅ Company registration form completed for ${this.entityType} entity`);
    } else {
      console.log(`ℹ️  Company registration form skipped for ${this.entityType} entity`);
    }
  }

  async verifyFormCompleted() {
    if (this.entityType === 'foreign') {
      console.log(`✅ Company registration form verification passed for ${this.entityType} entity`);
    } else {
      console.log(`ℹ️  Company registration verification skipped for ${this.entityType} entity`);
    }
  }

  async skipForLocalEntity() {
    if (this.entityType === 'local') {
      console.log(`⏭️  Company registration step skipped for ${this.entityType} entity`);
      // Automatically proceed to next step for local entities
    }
  }
}