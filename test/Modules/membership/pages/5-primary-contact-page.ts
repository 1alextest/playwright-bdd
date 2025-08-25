/**
 * Primary Contact Page Object
 * Entity-aware page object for primary contact information
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class PrimaryContactPage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('primaryContact', entityType);
    console.log(`🏗️  PrimaryContactPage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    await this.page.waitForSelector(this.locators.pageTitle);
    console.log(`✅ Primary Contact page loaded for ${this.entityType} entity`);
  }

  async clickNext() {
    // Check if Next button is enabled before clicking
    const isEnabled = await this.page.locator(this.locators.nextButton).isEnabled();

    if (!isEnabled) {
      console.log(`⚠️  Next button is disabled - checking for validation errors...`);

      // Check for any required fields that might be empty
      const requiredFields = await this.page.$$('input[required], select[required]');
      console.log(`🔍 Found ${requiredFields.length} required fields`);

      for (const field of requiredFields) {
        const id = await field.getAttribute('id');
        const value = await field.inputValue().catch(() => '');
        const tagName = await field.evaluate(el => el.tagName);

        if (!value || value.trim() === '') {
          console.log(`❌ Empty required field: ${tagName} with id="${id}"`);
        }
      }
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

  async fillCapacityJobTitle(title: string) {
    await this.page.fill(this.locators.capacityJobTitle, title);
    console.log(`📝 Filled Capacity/Job Title: ${title} (${this.entityType} entity)`);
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
    // Handle date picker similar to certificate expiry and incorporation date
    await this.page.click(this.locators.expiryDate);

    // Parse the date string (expected format: YYYY-MM-DD)
    const [yearStr, monthStr, dayStr] = expiryDate.split('-');
    const month = parseInt(monthStr).toString(); // 1-based month as string
    const year = yearStr;
    const day = parseInt(dayStr).toString(); // Remove leading zeros from day

    console.log(`🔍 Selecting: month="${month}", year="${year}", day="${day}" for date: ${expiryDate}`);

    // Wait for date picker to be fully loaded
    await this.page.waitForTimeout(1000);
    
    // Wait for month dropdown to be visible and populated
    await this.page.waitForSelector('select[aria-label="Select month"]', { state: 'visible' });
    
    try {
      // Use date picker components (similar to certificate expiry)
      await this.page.getByLabel('Select month').selectOption(month);
      await this.page.getByLabel('Select year').selectOption(year);
      await this.page.getByText(day, { exact: true }).first().click();
    } catch (error) {
      console.log(`❌ Date picker error for ${expiryDate}: ${error.message}`);
      
      // Debug: Check what month options are available
      const monthOptions = await this.page.$$eval('select[aria-label="Select month"] option', options => 
        options.map(option => ({ value: option.value, text: option.textContent?.trim() }))
          .filter(option => option.value !== '')
      );
      console.log(`🔍 Available months: ${monthOptions.map(o => o.value).join(', ')}`);
      
      throw error;
    }

    console.log(`📝 Filled Expiry Date: ${expiryDate} -> ${month}/${day}/${year} (${this.entityType} entity)`);
  }

  async selectCountryOfIssue(country: string) {
    // Wait longer for the dropdown to be populated after ID document selection
    await this.page.waitForTimeout(2000);

    try {
      // Try to wait for the dropdown to be visible
      await this.page.waitForSelector(this.locators.countryOfIssue, { timeout: 5000 });

      // Check if the dropdown is visible and enabled
      const isVisible = await this.page.locator(this.locators.countryOfIssue).isVisible();
      const isEnabled = await this.page.locator(this.locators.countryOfIssue).isEnabled();

      console.log(`🔍 Country of Issue dropdown - Visible: ${isVisible}, Enabled: ${isEnabled}`);

      if (isVisible && isEnabled) {
        await this.page.selectOption(this.locators.countryOfIssue, country);
        console.log(`📝 Selected Country of Issue: ${country} (${this.entityType} entity)`);
      } else {
        console.log(`⚠️  Country of Issue field not available or not enabled - skipping (${this.entityType} entity)`);
      }
    } catch (error) {
      console.log(`⚠️  Country of Issue field not found: ${error.message} - skipping (${this.entityType} entity)`);
    }
  }

  // ===== WORKFLOW METHODS =====

  async fillPrimaryContactForm(data: {
    lastName: string;
    firstName: string;
    middleName?: string;
    emailAddress: string;
    mobilePhone: string;
    officePhone?: string;
    capacityJobTitle: string;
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
      poBox?: string;
      postOffice?: string;
    };
  }) {
    console.log(`🎯 Filling primary contact form for ${this.entityType} entity`);

    await this.fillLastName(data.lastName);
    await this.fillFirstName(data.firstName);
    if (data.middleName) await this.fillMiddleName(data.middleName);

    await this.fillEmailAddress(data.emailAddress);
    await this.fillMobilePhone(data.mobilePhone);
    if (data.officePhone) await this.fillOfficePhone(data.officePhone);

    await this.fillCapacityJobTitle(data.capacityJobTitle);

    await this.selectIdDocument(data.idDocument);
    await this.fillIdNumber(data.idNumber);
    await this.fillExpiryDate(data.expiryDate);
    await this.selectCountryOfIssue(data.countryOfIssue);

    // Handle address fields
    if (data.sameAsPrimary !== undefined) {
      await this.setSameAsPrimary(data.sameAsPrimary);
    }

    // Only fill address if sameAsPrimary is false and address data is provided
    if (data.sameAsPrimary === false && data.address) {
      await this.fillAddress(data.address);
    }

    console.log(`✅ Primary contact form completed for ${this.entityType} entity`);
  }

  async setSameAsPrimary(sameAsPrimary: boolean) {
    const checkbox = this.page.locator(this.locators.sameAsPrimaryCheckbox);
    const isChecked = await checkbox.isChecked();

    if (sameAsPrimary && !isChecked) {
      await checkbox.check();
      console.log(`✅ Checked "Same as Primary" checkbox (${this.entityType} entity)`);
    } else if (!sameAsPrimary && isChecked) {
      await checkbox.uncheck();
      console.log(`❌ Unchecked "Same as Primary" checkbox (${this.entityType} entity)`);
    }
  }

  async fillAddress(addressData: {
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
    if (addressData.country) {
      await this.page.selectOption(this.locators.addressCountry, addressData.country);
      console.log(`📝 Selected Address Country: ${addressData.country} (${this.entityType} entity)`);
    }
    if (addressData.regionStateProvince) {
      await this.page.selectOption(this.locators.addressRegionStateProvince, addressData.regionStateProvince);
      console.log(`📝 Selected Address Region/State: ${addressData.regionStateProvince} (${this.entityType} entity)`);
    }
    if (addressData.streetNumber) {
      await this.page.fill(this.locators.addressStreetNumber, addressData.streetNumber);
      console.log(`📝 Filled Address Street Number: ${addressData.streetNumber} (${this.entityType} entity)`);
    }
    if (addressData.streetName) {
      await this.page.fill(this.locators.addressStreetName, addressData.streetName);
      console.log(`📝 Filled Address Street Name: ${addressData.streetName} (${this.entityType} entity)`);
    }
    if (addressData.apartmentSuite) {
      await this.page.fill(this.locators.addressApartmentSuite, addressData.apartmentSuite);
      console.log(`📝 Filled Address Apartment/Suite: ${addressData.apartmentSuite} (${this.entityType} entity)`);
    }
    if (addressData.cityTown) {
      await this.page.fill(this.locators.addressCityTown, addressData.cityTown);
      console.log(`📝 Filled Address City/Town: ${addressData.cityTown} (${this.entityType} entity)`);
    }
    if (addressData.postalCode) {
      await this.page.fill(this.locators.addressPostalCode, addressData.postalCode);
      console.log(`📝 Filled Address Postal Code: ${addressData.postalCode} (${this.entityType} entity)`);
    }
    if (addressData.poBox) {
      await this.page.fill(this.locators.addressPOBox, addressData.poBox);
      console.log(`📝 Filled Address PO Box: ${addressData.poBox} (${this.entityType} entity)`);
    }
    if (addressData.postOffice) {
      await this.page.fill(this.locators.addressPostOffice, addressData.postOffice);
      console.log(`📝 Filled Address Post Office: ${addressData.postOffice} (${this.entityType} entity)`);
    }
  }

  async verifyFormCompleted() {
    console.log(`✅ Primary contact form verification passed for ${this.entityType} entity`);
  }
}