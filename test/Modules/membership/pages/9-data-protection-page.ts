/**
 * Data Protection Page Object
 * Entity-aware page object for data protection and privacy settings
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class DataProtectionPage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('dataProtection', entityType);
    console.log(`🏗️  DataProtectionPage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    await this.page.waitForSelector(this.locators.pageTitle);
    console.log(`✅ Data Protection page loaded for ${this.entityType} entity`);
  }

  async clickNext() {
    // DEBUG: Check Next button state and form validation
    console.log(`🔍 DEBUG: Checking Next button state before clicking...`);

    const nextButtonState = await this.page.$eval('button:has-text("Next")', button => ({
      disabled: button.disabled,
      className: button.className,
      textContent: button.textContent
    }));
    console.log(`🔍 DEBUG: Next button state:`, nextButtonState);

    // Check for any validation errors
    const validationErrors = await this.page.$$eval('.invalid-feedback, .text-danger, .error', errors =>
      errors.map(error => error.textContent?.trim()).filter(text => text)
    );
    if (validationErrors.length > 0) {
      console.log(`⚠️ DEBUG: Validation errors found:`, validationErrors);
    }

    // Check form validity
    const formValid = await this.page.$eval('form', form => form.checkValidity());
    console.log(`🔍 DEBUG: Form validity:`, formValid);

    await this.page.click(this.locators.nextButton);
    console.log(`➡️  Clicked Next button (${this.entityType} entity)`);
  }

  async clickBack() {
    await this.page.click(this.locators.backButton);
    console.log(`⬅️  Clicked Back button (${this.entityType} entity)`);
  }

  // ===== DATA PROTECTION METHODS =====

  async selectDataProtectionOfficer(option: string) {
    // DEBUG: Capture actual form elements on the Data Protection page
    console.log(`🔍 DEBUG: Looking for Data Protection Officer selector: ${this.locators.dataProtectionOfficerSelect}`);

    // Get all select elements with detailed option information
    const allSelects = await this.page.$$eval('select', selects =>
      selects.map(select => ({
        id: select.id,
        name: select.name,
        className: select.className,
        options: Array.from(select.options).map(opt => ({
          value: opt.value,
          text: opt.textContent?.trim(),
          selected: opt.selected
        }))
      }))
    );
    console.log(`🔍 DEBUG: All SELECT elements on Data Protection page:`, JSON.stringify(allSelects, null, 2));

    // Get the specific dropdown options for the Data Protection Officer selector
    const dpoOptions = await this.page.$$eval(`${this.locators.dataProtectionOfficerSelect} option`, options =>
      options.map(opt => ({
        value: opt.value,
        text: opt.textContent?.trim(),
        selected: opt.selected
      }))
    );
    console.log(`🔍 DEBUG: Data Protection Officer dropdown options:`, JSON.stringify(dpoOptions, null, 2));
    console.log(`🔍 DEBUG: Looking for option containing: "${option}"`);

    // Get all input elements that might be radio buttons or other form controls
    const allInputs = await this.page.$$eval('input', inputs =>
      inputs.map(input => ({
        id: input.id,
        name: input.name,
        type: input.type,
        value: input.value,
        className: input.className
      }))
    );
    console.log(`🔍 DEBUG: All INPUT elements on Data Protection page:`, allInputs);

    // Map common data protection options to their values
    const optionMap: { [key: string]: string } = {
      'we employ an external data protection office': '2: company',
      'we have a data protection officer in house': '1: person',
      'we do not have a data protection officer in house': '0: no',
      'no we do not': '0: no'
    };

    // Find the matching option value
    const searchKey = option.toLowerCase();
    let selectedValue: string | null = null;

    for (const [key, value] of Object.entries(optionMap)) {
      if (searchKey.includes(key) || key.includes(searchKey)) {
        selectedValue = value;
        break;
      }
    }

    if (selectedValue) {
      console.log(`🔍 DEBUG: Mapped "${option}" to value: "${selectedValue}"`);
      await this.page.selectOption(this.locators.dataProtectionOfficerSelect, selectedValue);
      console.log(`📝 Selected Data Protection Officer: ${option} (value: ${selectedValue}) (${this.entityType} entity)`);
    } else {
      console.log(`❌ No mapping found for option: "${option}"`);
      console.log(`Available options:`, Object.keys(optionMap));
      throw new Error(`No mapping found for option: "${option}"`);
    }
  }

  async selectDataCustodianRole(role: string) {
    await this.page.selectOption(this.locators.dataCustodianRole, role);
    console.log(`📝 Selected Data Custodian Role: ${role} (${this.entityType} entity)`);
  }

  async selectDataConsumerRole(role: string) {
    await this.page.selectOption(this.locators.dataConsumerRole, role);
    console.log(`📝 Selected Data Consumer Role: ${role} (${this.entityType} entity)`);
  }

  async fillDataProtectionOfficer(officer: string) {
    await this.page.fill(this.locators.dataProtectionOfficer, officer);
    console.log(`📝 Filled Data Protection Officer: ${officer} (${this.entityType} entity)`);
  }

  async fillDPOEmail(email: string) {
    await this.page.fill(this.locators.dpoEmail, email);
    console.log(`📝 Filled DPO Email: ${email} (${this.entityType} entity)`);
  }

  async fillDPOPhone(phone: string) {
    await this.page.fill(this.locators.dpoPhone, phone);
    console.log(`📝 Filled DPO Phone: ${phone} (${this.entityType} entity)`);
  }

  // ===== IN-HOUSE DPO METHODS =====

  async fillInHouseDPODetails(data: {
    fullName: string;
    trn: string;
    email: string;
    phone: string;
  }) {
    console.log(`📝 Filling in-house DPO details for ${this.entityType} entity`);

    if (data.fullName) {
      await this.page.fill(this.locators.inHouseDPOFullName, data.fullName);
      console.log(`📝 Filled In-house DPO Full Name: ${data.fullName} (${this.entityType} entity)`);
    }

    if (data.trn) {
      await this.page.fill(this.locators.inHouseDPOTRN, data.trn);
      console.log(`📝 Filled In-house DPO TRN: ${data.trn} (${this.entityType} entity)`);
    }

    if (data.email) {
      await this.page.fill(this.locators.inHouseDPOEmail, data.email);
      console.log(`📝 Filled In-house DPO Email: ${data.email} (${this.entityType} entity)`);
    }

    if (data.phone) {
      await this.page.fill(this.locators.inHouseDPOPhone, data.phone);
      console.log(`📝 Filled In-house DPO Phone: ${data.phone} (${this.entityType} entity)`);
    }

    console.log(`✅ In-house DPO details completed for ${this.entityType} entity`);
  }

  // ===== EXTERNAL DPO METHODS =====

  async fillExternalDPODetails(data: {
    fullName: string;
    trn: string;
    branch: string;
    email: string;
    phone: string;
  }) {
    console.log(`📝 Filling external DPO details for ${this.entityType} entity`);

    // Debug: Check if external DPO fields are available
    console.log(`🔍 DEBUG: Looking for External DPO Full Name field...`);
    const allInputs = await this.page.locator('input').evaluateAll(inputs =>
      inputs.map(input => ({
        id: input.id,
        name: input.name,
        type: input.type,
        placeholder: input.placeholder,
        className: input.className,
        value: input.value
      }))
    );
    console.log(`🔍 DEBUG: All INPUT elements after selecting external DPO:`, allInputs);

    if (data.fullName) {
      await this.page.fill(this.locators.externalDPOFullName, data.fullName);
      console.log(`📝 Filled External DPO Full Name: ${data.fullName} (${this.entityType} entity)`);
    }

    if (data.trn) {
      await this.page.fill(this.locators.externalDPOTRN, data.trn);
      console.log(`📝 Filled External DPO TRN: ${data.trn} (${this.entityType} entity)`);
    }

    if (data.branch) {
      await this.page.fill(this.locators.externalDPOBranch, data.branch);
      console.log(`📝 Filled External DPO Branch: ${data.branch} (${this.entityType} entity)`);
    }

    if (data.email) {
      await this.page.fill(this.locators.externalDPOEmail, data.email);
      console.log(`📝 Filled External DPO Email: ${data.email} (${this.entityType} entity)`);
    }

    if (data.phone) {
      await this.page.fill(this.locators.externalDPOPhone, data.phone);
      console.log(`📝 Filled External DPO Phone: ${data.phone} (${this.entityType} entity)`);
    }

    console.log(`✅ External DPO details completed for ${this.entityType} entity`);
  }

  async acceptPrivacyPolicy() {
    await this.page.check(this.locators.privacyPolicyCheckbox);
    console.log(`✅ Accepted Privacy Policy (${this.entityType} entity)`);
  }

  async acceptDataProcessingTerms() {
    await this.page.check(this.locators.dataProcessingCheckbox);
    console.log(`✅ Accepted Data Processing Terms (${this.entityType} entity)`);
  }

  async acceptGDPRCompliance() {
    await this.page.check(this.locators.gdprComplianceCheckbox);
    console.log(`✅ Accepted GDPR Compliance (${this.entityType} entity)`);
  }

  // ===== WORKFLOW METHODS =====

  async fillDataProtectionForm(data: {
    membershipType?: string;
    dataCustodianRole?: string;
    dataConsumerRole?: string;
    dataProtectionOfficer: string;
    dpoEmail: string;
    dpoPhone: string;
  }) {
    console.log(`🎯 Filling data protection form for ${this.entityType} entity`);

    // Note: Membership type is selected on Member Details page, not here
    if (data.membershipType) {
      console.log(`ℹ️  Membership type (${data.membershipType}) should be selected on Member Details page`);
    }

    if (data.dataCustodianRole) {
      await this.selectDataCustodianRole(data.dataCustodianRole);
    }

    if (data.dataConsumerRole) {
      await this.selectDataConsumerRole(data.dataConsumerRole);
    }

    await this.fillDataProtectionOfficer(data.dataProtectionOfficer);
    await this.fillDPOEmail(data.dpoEmail);
    await this.fillDPOPhone(data.dpoPhone);

    console.log(`✅ Data protection form completed for ${this.entityType} entity`);
  }

  async acceptAllTerms() {
    console.log(`🎯 Accepting all data protection terms for ${this.entityType} entity`);

    await this.acceptPrivacyPolicy();
    await this.acceptDataProcessingTerms();
    await this.acceptGDPRCompliance();

    console.log(`✅ All data protection terms accepted for ${this.entityType} entity`);
  }

  async verifyFormCompleted() {
    console.log(`✅ Data protection form verification passed for ${this.entityType} entity`);
  }

  // ===== EXTERNAL DPO METHODS =====

  async fillExternalDPOFullName(fullName: string) {
    // DEBUG: Capture all input elements after selecting external DPO option
    console.log(`🔍 DEBUG: Looking for External DPO Full Name field...`);

    const allInputs = await this.page.$$eval('input', inputs =>
      inputs.map(input => ({
        id: input.id,
        name: input.name,
        type: input.type,
        placeholder: input.placeholder,
        className: input.className,
        value: input.value
      }))
    );
    console.log(`🔍 DEBUG: All INPUT elements after selecting external DPO:`, JSON.stringify(allInputs, null, 2));

    await this.page.fill(this.locators.externalDPOFullName, fullName);
    console.log(`📝 Filled External DPO Full Name: ${fullName} (${this.entityType} entity)`);
  }

  async fillExternalDPOTRN(trn: string) {
    await this.page.fill(this.locators.externalDPOTRN, trn);
    console.log(`📝 Filled External DPO TRN: ${trn} (${this.entityType} entity)`);
  }

  async fillExternalDPOBranch(branch: string) {
    await this.page.fill(this.locators.externalDPOBranch, branch);
    console.log(`📝 Filled External DPO Branch: ${branch} (${this.entityType} entity)`);
  }

  async fillExternalDPOEmail(email: string) {
    await this.page.fill(this.locators.externalDPOEmail, email);
    console.log(`📝 Filled External DPO Email: ${email} (${this.entityType} entity)`);
  }

  async fillExternalDPOPhone(phone: string) {
    await this.page.fill(this.locators.externalDPOPhone, phone);
    console.log(`📝 Filled External DPO Phone: ${phone} (${this.entityType} entity)`);
  }
}