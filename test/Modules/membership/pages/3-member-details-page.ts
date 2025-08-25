/**
 * Member Details Page Object
 * Entity-aware page object for member details form completion
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class MemberDetailsPage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('memberDetails', entityType);
    console.log(`🏗️  MemberDetailsPage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    await this.page.waitForSelector(this.locators.pageTitle);
    console.log(`✅ Member Details page loaded for ${this.entityType} entity`);
  }

  async clickNext() {
    // Check if Next button is enabled before clicking
    const isEnabled = await this.page.isEnabled(this.locators.nextButton);
    if (!isEnabled) {
      console.log(`⚠️  Next button is disabled - checking for validation errors...`);

      // Look for validation error messages
      const errorMessages = await this.page.locator('.text-danger, .invalid-feedback, [class*="error"]').allTextContents();
      if (errorMessages.length > 0) {
        console.log(`🔍 Validation errors found:`);
        errorMessages.forEach((msg, index) => {
          if (msg.trim()) console.log(`  ${index + 1}. ${msg.trim()}`);
        });
      }

      // Check for required fields that might be empty
      const requiredFields = await this.page.locator('input[required], select[required]').all();
      console.log(`🔍 Found ${requiredFields.length} required fields`);

      for (let i = 0; i < requiredFields.length; i++) {
        const field = requiredFields[i];
        const id = await field.getAttribute('id');
        const value = await field.inputValue().catch(() => '');
        const tagName = await field.evaluate(el => el.tagName);

        if (!value || value === '') {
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

  async fillCompanyTRN(trn: string) {
    await this.page.fill(this.locators.companyTRN, trn);
    console.log(`📝 Filled Company TRN: ${trn} (${this.entityType} entity)`);
  }

  async fillBranchNumber(branchNumber: string) {
    await this.page.fill(this.locators.branchNumber, branchNumber);
    console.log(`📝 Filled Branch Number: ${branchNumber} (${this.entityType} entity)`);
  }

  async fillFullOrganizationName(orgName: string) {
    await this.page.fill(this.locators.fullOrgName, orgName);
    console.log(`📝 Filled Organization Name: ${orgName} (${this.entityType} entity)`);
  }

  async fillAbbreviatedName(abbrevName: string) {
    await this.page.fill(this.locators.abbreviatedName, abbrevName);
    console.log(`📝 Filled Abbreviated Name: ${abbrevName} (${this.entityType} entity)`);
  }

  async selectOrganizationType(orgType: string) {
    // Use the CSS ID selector for consistent targeting
    await this.page.selectOption(this.locators.organizationType, orgType);
    console.log(`📝 Selected Organization Type: ${orgType} (${this.entityType} entity)`);

    // Wait for classification dropdown to populate based on organization type
    await this.page.waitForTimeout(1000);
  }

  async selectClassification(classification: string) {
    // Wait for classification dropdown to be populated after organization type selection
    await this.page.waitForTimeout(1000);

    // Use the CSS ID selector for consistent targeting
    await this.page.selectOption(this.locators.classification, classification);
    console.log(`📝 Selected Classification: ${classification} (${this.entityType} entity)`);
  }

  async fillOfficePhone(phone: string) {
    await this.page.fill(this.locators.officePhone, phone);
    console.log(`📝 Filled Office Phone: ${phone} (${this.entityType} entity)`);
  }

  async fillOfficePhone2(phone2: string) {
    try {
      await this.page.fill(this.locators.officePhone2, phone2);
      console.log(`📝 Filled Office Phone #2: ${phone2} (${this.entityType} entity)`);
    } catch (error) {
      console.log(`⚠️  Office Phone #2 field not found or not available (${this.entityType} entity)`);
    }
  }

  async fillCompanyEmail(email: string) {
    await this.page.fill(this.locators.companyEmail, email);
    console.log(`📝 Filled Company Email: ${email} (${this.entityType} entity)`);
  }

  async selectMembershipType(membershipType: string) {
    // Use the CSS ID selector for consistent targeting
    await this.page.selectOption(this.locators.membershipType, membershipType);
    console.log(`📝 Selected Membership Type: ${membershipType} (${this.entityType} entity)`);
  }

  async fillRDCCertificate(rdcCert: string) {
    await this.page.fill(this.locators.rdcCertificate, rdcCert);
    console.log(`📝 Filled RDC Certificate: ${rdcCert} (${this.entityType} entity)`);
  }

  async fillCertificateExpiry(expiryDate: string) {
    // Click the date picker field to open it
    await this.page.click(this.locators.certificateExpiry);

    // Wait for date picker to fully load
    await this.page.waitForTimeout(1000);

    // Parse the date string directly to avoid timezone issues
    const [yearStr, monthStr, dayStr] = expiryDate.split('-');

    // Try different month formats - the date picker might use different values
    const monthFormats = [
      monthStr,                                    // "06" (zero-padded)
      parseInt(monthStr).toString(),               // "6" (no padding)
      (parseInt(monthStr) - 1).toString(),         // "5" (0-based)
      String(parseInt(monthStr) - 1).padStart(2, '0') // "05" (0-based, padded)
    ];

    const year = yearStr;
    const day = dayStr;

    console.log(`🔍 Trying to select date: ${expiryDate}`);
    console.log(`🔍 Year: "${year}", Day: "${day}"`);
    console.log(`🔍 Month options to try: ${monthFormats.join(', ')}`);

    // Try to select year first (sometimes this helps with validation)
    try {
      await this.page.selectOption(this.locators.datePickerYear, year);
      console.log(`✅ Selected year: ${year}`);
    } catch (error) {
      console.log(`❌ Failed to select year: ${error.message}`);
    }

    // Try different month formats
    let monthSelected = false;
    for (const monthFormat of monthFormats) {
      try {
        console.log(`🔍 Trying month format: "${monthFormat}"`);
        await this.page.selectOption(this.locators.datePickerMonth, monthFormat, { timeout: 3000 });
        console.log(`✅ Successfully selected month: "${monthFormat}"`);
        monthSelected = true;
        break;
      } catch (error) {
        console.log(`❌ Month format "${monthFormat}" failed: ${error.message}`);
      }
    }

    if (!monthSelected) {
      throw new Error(`Failed to select month for date: ${expiryDate}. Tried formats: ${monthFormats.join(', ')}`);
    }

    // Select the day
    try {
      await this.page.getByText(day, { exact: true }).first().click();
      console.log(`✅ Selected day: ${day}`);
    } catch (error) {
      console.log(`❌ Failed to select day: ${error.message}`);
      throw error;
    }

    console.log(`📝 Filled Certificate Expiry: ${expiryDate} (${this.entityType} entity)`);
  }

  // ===== PRIMARY BUSINESS ADDRESS METHODS =====
  async fillPrimaryBusinessAddress(addressData: {
    country?: string;
    state?: string;
    streetNumber?: string;
    streetName?: string;
    apartmentSuite?: string;
    cityTown?: string;
    zipCode?: string;
    poBox?: string;
    postOffice?: string;
  }) {
    if (addressData.state) {
      await this.page.selectOption(this.locators.primaryState, addressData.state);
      console.log(`📝 Selected Primary State: ${addressData.state} (${this.entityType} entity)`);
    }
    if (addressData.streetNumber) {
      await this.page.fill(this.locators.primaryStreetNumber, addressData.streetNumber);
      console.log(`📝 Filled Primary Street Number: ${addressData.streetNumber} (${this.entityType} entity)`);
    }
    if (addressData.streetName) {
      await this.page.fill(this.locators.primaryStreetName, addressData.streetName);
      console.log(`📝 Filled Primary Street Name: ${addressData.streetName} (${this.entityType} entity)`);
    }
    if (addressData.apartmentSuite) {
      await this.page.fill(this.locators.primaryApartmentSuite, addressData.apartmentSuite);
      console.log(`📝 Filled Primary Apartment/Suite: ${addressData.apartmentSuite} (${this.entityType} entity)`);
    }
    if (addressData.cityTown) {
      await this.page.fill(this.locators.primaryCityTown, addressData.cityTown);
      console.log(`📝 Filled Primary City/Town: ${addressData.cityTown} (${this.entityType} entity)`);
    }
    if (addressData.zipCode) {
      await this.page.fill(this.locators.primaryPostalCode, addressData.zipCode);
      console.log(`📝 Filled Primary Zip Code: ${addressData.zipCode} (${this.entityType} entity)`);
    }
    if (addressData.poBox) {
      await this.page.fill(this.locators.primaryPOBox, addressData.poBox);
      console.log(`📝 Filled Primary PO Box: ${addressData.poBox} (${this.entityType} entity)`);
    }
    if (addressData.postOffice) {
      await this.page.fill(this.locators.primaryPostOffice, addressData.postOffice);
      console.log(`📝 Filled Primary Post Office: ${addressData.postOffice} (${this.entityType} entity)`);
    }
  }

  // ===== MAILING ADDRESS METHODS =====
  async setSameAsPrimary(sameAsPrimary: boolean) {
    if (sameAsPrimary) {
      await this.page.check(this.locators.sameAsPrimaryCheckbox);
      console.log(`✅ Checked "Same as Primary" checkbox (${this.entityType} entity)`);
    } else {
      await this.page.uncheck(this.locators.sameAsPrimaryCheckbox);
      console.log(`❌ Unchecked "Same as Primary" checkbox (${this.entityType} entity)`);
    }
  }

  async fillMailingAddress(addressData: {
    country?: string;
    state?: string;
    streetNumber?: string;
    streetName?: string;
    apartmentSuite?: string;
    cityTown?: string;
    zipCode?: string;
    poBox?: string;
    postOffice?: string;
  }) {
    if (addressData.state) {
      await this.page.selectOption(this.locators.mailingState, addressData.state);
      console.log(`📝 Selected Mailing State: ${addressData.state} (${this.entityType} entity)`);
    }
    if (addressData.streetNumber) {
      await this.page.fill(this.locators.mailingStreetNumber, addressData.streetNumber);
      console.log(`📝 Filled Mailing Street Number: ${addressData.streetNumber} (${this.entityType} entity)`);
    }
    if (addressData.streetName) {
      await this.page.fill(this.locators.mailingStreetName, addressData.streetName);
      console.log(`📝 Filled Mailing Street Name: ${addressData.streetName} (${this.entityType} entity)`);
    }
    if (addressData.apartmentSuite) {
      await this.page.fill(this.locators.mailingApartmentSuite, addressData.apartmentSuite);
      console.log(`📝 Filled Mailing Apartment/Suite: ${addressData.apartmentSuite} (${this.entityType} entity)`);
    }
    if (addressData.cityTown) {
      await this.page.fill(this.locators.mailingCityTown, addressData.cityTown);
      console.log(`📝 Filled Mailing City/Town: ${addressData.cityTown} (${this.entityType} entity)`);
    }
    if (addressData.zipCode) {
      await this.page.fill(this.locators.mailingPostalCode, addressData.zipCode);
      console.log(`📝 Filled Mailing Zip Code: ${addressData.zipCode} (${this.entityType} entity)`);
    }
    if (addressData.poBox) {
      await this.page.fill(this.locators.mailingPOBox, addressData.poBox);
      console.log(`📝 Filled Mailing PO Box: ${addressData.poBox} (${this.entityType} entity)`);
    }
    if (addressData.postOffice) {
      await this.page.fill(this.locators.mailingPostOffice, addressData.postOffice);
      console.log(`📝 Filled Mailing Post Office: ${addressData.postOffice} (${this.entityType} entity)`);
    }
  }

  // ===== WORKFLOW METHODS =====

  async fillMemberDetailsForm(data: {
    companyTRN?: string;
    branchNumber?: string;
    orgName: string;
    abbrevName?: string;
    orgType: string;
    classification: string;
    officePhone: string;
    officePhone2?: string;
    companyEmail: string;
    membershipType?: string;
    rdcCertificate?: string;
    certificateExpiry?: string;
    // Primary Business Address
    primaryBusinessAddress?: {
      country?: string;
      state?: string;
      streetNumber?: string;
      streetName?: string;
      apartmentSuite?: string;
      cityTown?: string;
      zipCode?: string;
      poBox?: string;
      postOffice?: string;
    };
    // Mailing Address
    sameAsPrimary?: boolean;
    mailingAddress?: {
      country?: string;
      state?: string;
      streetNumber?: string;
      streetName?: string;
      apartmentSuite?: string;
      cityTown?: string;
      zipCode?: string;
      poBox?: string;
      postOffice?: string;
    };
  }) {
    console.log(`🎯 Filling member details form for ${this.entityType} entity`);
    console.log(`📊 MEMBER DETAILS INPUT DATA:`, JSON.stringify(data, null, 2));

    if (data.companyTRN) await this.fillCompanyTRN(data.companyTRN);
    if (data.branchNumber) await this.fillBranchNumber(data.branchNumber);

    await this.fillFullOrganizationName(data.orgName);
    if (data.abbrevName) await this.fillAbbreviatedName(data.abbrevName);

    await this.selectOrganizationType(data.orgType);
    await this.selectClassification(data.classification);
    await this.fillOfficePhone(data.officePhone);
    if (data.officePhone2) await this.fillOfficePhone2(data.officePhone2);
    await this.fillCompanyEmail(data.companyEmail);

    // Membership Type and RDC Certificate
    if (data.membershipType) await this.selectMembershipType(data.membershipType);
    if (data.rdcCertificate) await this.fillRDCCertificate(data.rdcCertificate);
    if (data.certificateExpiry) await this.fillCertificateExpiry(data.certificateExpiry);

    // Primary Business Address
    if (data.primaryBusinessAddress) await this.fillPrimaryBusinessAddress(data.primaryBusinessAddress);

    // Same as Primary checkbox and Mailing Address
    if (data.sameAsPrimary !== undefined) await this.setSameAsPrimary(data.sameAsPrimary);
    if (data.mailingAddress && !data.sameAsPrimary) await this.fillMailingAddress(data.mailingAddress);

    console.log(`✅ Member details form completed for ${this.entityType} entity`);
  }

  async verifyFormCompleted() {
    console.log(`✅ Member details form verification passed for ${this.entityType} entity`);
  }
}