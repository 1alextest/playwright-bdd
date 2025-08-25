import { Page } from '@playwright/test';
import { AccreditationBasePage } from './AccreditationBasePage';
import { getAccreditationPageLocators } from '../config/locators.config';
import { AccreditationEntityType } from '../config/entity-types';

/**
 * Company Information Page for Third-Party Accreditation
 * Handles different entity types (incorporated-company, partnership, sole-proprietorship)
 */
export class CompanyInformationPage extends AccreditationBasePage {
  private locators: any;

  constructor(page: Page, entityType: AccreditationEntityType) {
    super(page, entityType);
    this.locators = getAccreditationPageLocators('companyInformation', entityType);
  }

  /**
   * Navigate to company information page
   */
  async goto(): Promise<void> {
    await super.goto('/third-party-accreditation/company-information');
    await this.verifyPageLoaded();
  }

  /**
   * Verify the company information page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await this.waitForElement(this.locators.pageTitle);
    await this.verifyElementVisible(this.locators.pageTitle);
  }

  // ========== Individual Field Methods ==========

  async fillCompanyName(name: string): Promise<void> {
    const nameField = this.entityType === 'incorporated-company' ? 
      this.locators.companyName : 
      this.entityType === 'partnership' ? 
        this.locators.partnershipName : 
        this.locators.businessName;
    
    await this.fillInput(nameField, name);
  }

  async fillRegistrationNumber(regNumber: string): Promise<void> {
    await this.fillInput(this.locators.registrationNumber, regNumber);
  }

  async fillEstablishmentDate(date: string): Promise<void> {
    const dateField = this.entityType === 'incorporated-company' ? 
      this.locators.incorporationDate : 
      this.entityType === 'partnership' ? 
        this.locators.formationDate : 
        this.locators.startDate;
    
    await this.fillInput(dateField, date);
  }

  async fillBusinessAddress(address: string): Promise<void> {
    await this.fillTextarea(this.locators.businessAddress, address);
  }

  async fillMailingAddress(address: string): Promise<void> {
    await this.fillTextarea(this.locators.mailingAddress, address);
  }

  async fillPhoneNumber(phone: string): Promise<void> {
    await this.fillInput(this.locators.phoneNumber, phone);
  }

  async fillEmailAddress(email: string): Promise<void> {
    await this.fillInput(this.locators.emailAddress, email);
  }

  async fillWebsite(website: string): Promise<void> {
    await this.fillInput(this.locators.website, website);
  }

  async fillBusinessDescription(description: string): Promise<void> {
    await this.fillTextarea(this.locators.businessDescription, description);
  }

  async fillNumberOfPartners(numberOfPartners: string): Promise<void> {
    if (this.entityType === 'partnership' && this.locators.numberOfPartners) {
      await this.fillInput(this.locators.numberOfPartners, numberOfPartners);
    }
  }

  // ========== Workflow Methods ==========

  /**
   * Fill basic company information
   */
  async fillBasicInformation(data: {
    name: string;
    registrationNumber: string;
    establishmentDate: string;
    businessAddress: string;
    mailingAddress?: string;
  }): Promise<void> {
    console.log(`Filling basic information for ${this.entityType}...`);

    await this.fillCompanyName(data.name);
    await this.fillRegistrationNumber(data.registrationNumber);
    await this.fillEstablishmentDate(data.establishmentDate);
    await this.fillBusinessAddress(data.businessAddress);
    
    if (data.mailingAddress) {
      await this.fillMailingAddress(data.mailingAddress);
    }
  }

  /**
   * Fill contact information
   */
  async fillContactInformation(data: {
    phone: string;
    email: string;
    website?: string;
  }): Promise<void> {
    console.log(`Filling contact information for ${this.entityType}...`);

    await this.fillPhoneNumber(data.phone);
    await this.fillEmailAddress(data.email);
    
    if (data.website) {
      await this.fillWebsite(data.website);
    }
  }

  /**
   * Fill business details
   */
  async fillBusinessDetails(data: {
    description: string;
    numberOfPartners?: string;
  }): Promise<void> {
    console.log(`Filling business details for ${this.entityType}...`);

    await this.fillBusinessDescription(data.description);
    
    if (data.numberOfPartners && this.entityType === 'partnership') {
      await this.fillNumberOfPartners(data.numberOfPartners);
    }
  }

  /**
   * Complete the entire company information form
   */
  async completeForm(data: {
    name: string;
    registrationNumber: string;
    establishmentDate: string;
    businessAddress: string;
    mailingAddress?: string;
    phone: string;
    email: string;
    website?: string;
    description: string;
    numberOfPartners?: string;
  }): Promise<void> {
    console.log(`Completing company information form for ${this.entityType}...`);

    await this.fillBasicInformation({
      name: data.name,
      registrationNumber: data.registrationNumber,
      establishmentDate: data.establishmentDate,
      businessAddress: data.businessAddress,
      mailingAddress: data.mailingAddress,
    });

    await this.fillContactInformation({
      phone: data.phone,
      email: data.email,
      website: data.website,
    });

    await this.fillBusinessDetails({
      description: data.description,
      numberOfPartners: data.numberOfPartners,
    });
  }

  // ========== Navigation Methods ==========

  async clickNext(): Promise<void> {
    await this.clickElement(this.locators.nextButton);
    await this.waitForNetworkIdle();
  }

  async clickBack(): Promise<void> {
    await this.clickElement(this.locators.backButton);
    await this.waitForNetworkIdle();
  }

  // ========== Verification Methods ==========

  async verifyFormCompleted(): Promise<void> {
    console.log(`Verifying company information form completion for ${this.entityType}...`);
    
    // Verify required fields based on entity type
    const requiredFields = [
      this.entityType === 'incorporated-company' ? this.locators.companyName : 
      this.entityType === 'partnership' ? this.locators.partnershipName : 
      this.locators.businessName,
      this.locators.registrationNumber,
      this.locators.businessAddress,
      this.locators.phoneNumber,
      this.locators.emailAddress,
    ];

    await this.verifyRequiredFieldsFilled(requiredFields);
  }

  async verifyEntitySpecificFields(): Promise<void> {
    console.log(`Verifying entity-specific fields for ${this.entityType}...`);

    switch (this.entityType) {
      case 'incorporated-company':
        await this.verifyElementVisible(this.locators.companyName);
        await this.verifyElementVisible(this.locators.incorporationDate);
        break;
      case 'partnership':
        await this.verifyElementVisible(this.locators.partnershipName);
        await this.verifyElementVisible(this.locators.formationDate);
        if (this.locators.numberOfPartners) {
          await this.verifyElementVisible(this.locators.numberOfPartners);
        }
        break;
      case 'sole-proprietorship':
        await this.verifyElementVisible(this.locators.businessName);
        await this.verifyElementVisible(this.locators.startDate);
        break;
    }
  }
}
