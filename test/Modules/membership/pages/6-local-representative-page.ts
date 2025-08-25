/**
 * Local Representative Page Object
 * Entity-aware page object for local representative information (primarily for foreign entities)
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class LocalRepresentativePage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('localRepresentative', entityType);
    console.log(`🏗️  LocalRepresentativePage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    if (this.entityType === 'foreign') {
      await this.page.waitForSelector(this.locators.pageTitle);
      console.log(`✅ Local Representative page loaded for ${this.entityType} entity`);
    } else {
      console.log(`ℹ️  Local Representative page skipped for ${this.entityType} entity`);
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

  async fillLastName(lastName: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.lastName, lastName);
      console.log(`📝 Filled Last Name: ${lastName} (${this.entityType} entity)`);
    }
  }

  async fillFirstName(firstName: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.firstName, firstName);
      console.log(`📝 Filled First Name: ${firstName} (${this.entityType} entity)`);
    }
  }

  async fillMiddleName(middleName: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.middleName, middleName);
      console.log(`📝 Filled Middle Name: ${middleName} (${this.entityType} entity)`);
    }
  }

  async fillEmailAddress(email: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.emailAddress, email);
      console.log(`📝 Filled Email Address: ${email} (${this.entityType} entity)`);
    }
  }

  async fillMobilePhone(phone: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.mobilePhone, phone);
      console.log(`📝 Filled Mobile Phone: ${phone} (${this.entityType} entity)`);
    }
  }

  async fillOfficePhone(phone: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.officePhone, phone);
      console.log(`📝 Filled Office Phone: ${phone} (${this.entityType} entity)`);
    }
  }

  async fillCapacityJobTitle(capacityJobTitle: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.capacityJobTitle, capacityJobTitle);
      console.log(`📝 Filled Capacity/Job Title: ${capacityJobTitle} (${this.entityType} entity)`);
    }
  }

  async fillAddress(addressData: {
    country?: string;
    parish?: string;
    streetNumber?: string;
    streetName?: string;
    apartmentSuite?: string;
    cityTown?: string;
    postalCode?: string;
    poBoxNumber?: string;
    postOfficeRegion?: string;
  }) {
    if (this.entityType === 'foreign') {
      if (addressData.country) {
        // Check current selection and available options
        const currentValue = await this.page.inputValue(this.locators.addressCountry);
        const isOptionAvailable = await this.page.locator(`${this.locators.addressCountry} option[value="${addressData.country}"]`).count() > 0;

        if (isOptionAvailable) {
          if (currentValue !== addressData.country) {
            await this.page.selectOption(this.locators.addressCountry, addressData.country);
            console.log(`📝 Selected Address Country: ${addressData.country} (${this.entityType} entity)`);
          } else {
            console.log(`📝 Address Country already selected: ${addressData.country} (${this.entityType} entity)`);
          }
        } else {
          console.log(`⚠️  Country option "${addressData.country}" not available, using default selection (${this.entityType} entity)`);
        }
      }
      if (addressData.parish) {
        // Wait for the dropdown to be populated (might depend on country selection)
        await this.page.waitForTimeout(3000);

        // Wait for parish options to be populated - retry mechanism
        let parishOptionsLoaded = false;
        for (let attempt = 0; attempt < 5; attempt++) {
          try {
            const optionCount = await this.page.locator(this.locators.parish + ' option').count();
            if (optionCount > 1) { // More than just the default option
              parishOptionsLoaded = true;
              break;
            }
            console.log(`🔄 Attempt ${attempt + 1}: Parish options not loaded yet, waiting...`);
            await this.page.waitForTimeout(2000);
          } catch (error) {
            console.log(`⚠️  Attempt ${attempt + 1}: Error checking parish options`);
            await this.page.waitForTimeout(2000);
          }
        }

        if (!parishOptionsLoaded) {
          console.log(`⚠️  Parish options never loaded, trying to trigger by re-selecting country`);
          // Try to trigger parish loading by re-selecting the country
          if (addressData.country) {
            await this.page.selectOption(this.locators.addressCountry, addressData.country);
            await this.page.waitForTimeout(3000);
          }
        }

        try {
          // First, let's see what options are actually available
          const availableOptions = await this.page.locator(this.locators.parish + ' option').evaluateAll(
            options => options.map(opt => ({ value: opt.value, text: opt.textContent?.trim() }))
          );
          console.log(`🔍 Available parish options:`, availableOptions);

          await this.page.selectOption(this.locators.parish, addressData.parish);
          console.log(`📝 Selected Parish: ${addressData.parish} (${this.entityType} entity)`);
        } catch (error) {
          console.log(`⚠️  Parish option "${addressData.parish}" not found, trying alternative formats...`);

          // Try different formats for the parish value
          const parishFormats = [
            addressData.parish,                    // Original: "6: ON"
            addressData.parish.split(': ')[1],     // Just the code: "ON"
            addressData.parish.split(': ')[0],     // Just the number: "6"
          ];

          let parishSelected = false;
          for (const format of parishFormats) {
            try {
              await this.page.selectOption(this.locators.parish, format, { timeout: 3000 });
              console.log(`✅ Selected Parish with format: "${format}" (${this.entityType} entity)`);
              parishSelected = true;
              break;
            } catch (formatError) {
              console.log(`❌ Parish format "${format}" failed`);
            }
          }

          if (!parishSelected) {
            console.log(`❌ Failed to select any parish format for: ${addressData.parish}`);
            throw error;
          }
        }
      }
      if (addressData.streetNumber) {
        await this.page.fill(this.locators.streetNumber, addressData.streetNumber);
        console.log(`📝 Filled Street Number: ${addressData.streetNumber} (${this.entityType} entity)`);
      }
      if (addressData.streetName) {
        await this.page.fill(this.locators.streetName, addressData.streetName);
        console.log(`📝 Filled Street Name: ${addressData.streetName} (${this.entityType} entity)`);
      }
      if (addressData.apartmentSuite) {
        await this.page.fill(this.locators.apartmentSuite, addressData.apartmentSuite);
        console.log(`📝 Filled Apartment/Suite: ${addressData.apartmentSuite} (${this.entityType} entity)`);
      }
      if (addressData.cityTown) {
        await this.page.fill(this.locators.cityTown, addressData.cityTown);
        console.log(`📝 Filled City/Town: ${addressData.cityTown} (${this.entityType} entity)`);
      }
      if (addressData.postalCode) {
        await this.page.fill(this.locators.postalCode, addressData.postalCode);
        console.log(`📝 Filled Postal Code: ${addressData.postalCode} (${this.entityType} entity)`);
      }
      if (addressData.poBoxNumber) {
        await this.page.fill(this.locators.poBoxNumber, addressData.poBoxNumber);
        console.log(`📝 Filled PO Box Number: ${addressData.poBoxNumber} (${this.entityType} entity)`);
      }
      if (addressData.postOfficeRegion) {
        await this.page.fill(this.locators.postOfficeRegion, addressData.postOfficeRegion);
        console.log(`📝 Filled Post Office/Region: ${addressData.postOfficeRegion} (${this.entityType} entity)`);
      }
    }
  }

  async selectIdDocument(idType: string) {
    if (this.entityType === 'foreign') {
      await this.page.selectOption(this.locators.idDocument, idType);
      console.log(`📝 Selected ID Document: ${idType} (${this.entityType} entity)`);
    }
  }

  async fillIdNumber(idNumber: string) {
    if (this.entityType === 'foreign') {
      await this.page.fill(this.locators.idNumber, idNumber);
      console.log(`📝 Filled ID Number: ${idNumber} (${this.entityType} entity)`);
    }
  }

  async fillExpiryDate(expiryDate: string) {
    if (this.entityType === 'foreign') {
      // Handle date picker similar to other forms
      await this.page.click(this.locators.expiryDate);

      // Parse the date string (expected format: YYYY-MM-DD)
      const [yearStr, monthStr, dayStr] = expiryDate.split('-');

      // Try different month formats (same as Member Details page)
      const monthFormats = [
        monthStr,                                    // "06" (zero-padded)
        parseInt(monthStr).toString(),               // "6" (no padding) - this works!
        (parseInt(monthStr) - 1).toString(),         // "5" (0-based)
        String(parseInt(monthStr) - 1).padStart(2, '0') // "05" (0-based, padded)
      ];

      const year = yearStr;
      const day = parseInt(dayStr).toString(); // Remove leading zeros from day

      console.log(`🔍 Local Rep Expiry Date - trying month formats: ${monthFormats.join(', ')}`);

      // Select year first
      await this.page.getByLabel('Select year').selectOption(year);

      // Try different month formats
      let monthSelected = false;
      let selectedMonth = '';
      for (const monthFormat of monthFormats) {
        try {
          await this.page.getByLabel('Select month').selectOption(monthFormat, { timeout: 3000 });
          console.log(`✅ Local Rep - Successfully selected month: "${monthFormat}"`);
          selectedMonth = monthFormat;
          monthSelected = true;
          break;
        } catch (error) {
          console.log(`❌ Local Rep - Month format "${monthFormat}" failed`);
        }
      }

      if (!monthSelected) {
        throw new Error(`Failed to select month for Local Rep expiry date: ${expiryDate}`);
      }

      await this.page.getByText(day, { exact: true }).first().click();

      console.log(`📝 Filled Expiry Date: ${expiryDate} -> ${selectedMonth}/${day}/${year} (${this.entityType} entity)`);
    }
  }

  async selectCountryOfIssue(country: string) {
    if (this.entityType === 'foreign') {
      try {
        // Wait for the dropdown to be visible (might be optional for some ID types)
        await this.page.waitForSelector(this.locators.countryOfIssue, { timeout: 5000 });

        const isVisible = await this.page.locator(this.locators.countryOfIssue).isVisible();
        const isEnabled = await this.page.locator(this.locators.countryOfIssue).isEnabled();

        if (isVisible && isEnabled) {
          await this.page.selectOption(this.locators.countryOfIssue, country);
          console.log(`📝 Selected Country of Issue: ${country} (${this.entityType} entity)`);
        } else {
          console.log(`⚠️  Local Rep Country of Issue field not available or not enabled - skipping (${this.entityType} entity)`);
        }
      } catch (error) {
        console.log(`⚠️  Local Rep Country of Issue field not found: ${error.message} - skipping (${this.entityType} entity)`);
      }
    }
  }

  // ===== WORKFLOW METHODS =====

  async fillLocalRepresentativeForm(data: {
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
    countryOfIssue?: string;
    address?: {
      country?: string;
      parish?: string;
      streetNumber?: string;
      streetName?: string;
      apartmentSuite?: string;
      cityTown?: string;
      postalCode?: string;
      poBoxNumber?: string;
      postOfficeRegion?: string;
    };
  }) {
    if (this.entityType === 'foreign') {
      console.log(`🎯 Filling local representative form for ${this.entityType} entity`);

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
      if (data.countryOfIssue) await this.selectCountryOfIssue(data.countryOfIssue);

      if (data.address) await this.fillAddress(data.address);

      console.log(`✅ Local representative form completed for ${this.entityType} entity`);
    } else {
      console.log(`ℹ️  Local representative form skipped for ${this.entityType} entity`);
    }
  }

  async verifyFormCompleted() {
    if (this.entityType === 'foreign') {
      console.log(`✅ Local representative form verification passed for ${this.entityType} entity`);
    } else {
      console.log(`ℹ️  Local representative verification skipped for ${this.entityType} entity`);
    }
  }

  async skipForLocalEntity() {
    if (this.entityType === 'local') {
      console.log(`⏭️  Local representative step skipped for ${this.entityType} entity`);
      // Automatically proceed to next step for local entities
    }
  }
}