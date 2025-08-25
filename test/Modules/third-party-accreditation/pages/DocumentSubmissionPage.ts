import { Page } from '@playwright/test';
import { AccreditationBasePage } from './AccreditationBasePage';
import { getAccreditationPageLocators } from '../config/locators.config';
import { AccreditationEntityType, ACCREDITATION_ENTITY_CONFIG } from '../config/entity-types';

/**
 * Document Submission Page for Third-Party Accreditation
 * Handles different document requirements based on entity type
 */
export class DocumentSubmissionPage extends AccreditationBasePage {
  private locators: any;

  constructor(page: Page, entityType: AccreditationEntityType) {
    super(page, entityType);
    this.locators = getAccreditationPageLocators('documentSubmission', entityType);
  }

  /**
   * Navigate to document submission page
   */
  async goto(): Promise<void> {
    await super.goto('/third-party-accreditation/document-submission');
    await this.verifyPageLoaded();
  }

  /**
   * Verify the document submission page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await this.waitForElement(this.locators.pageTitle);
    await this.verifyElementVisible(this.locators.pageTitle);
  }

  // ========== Document Upload Methods ==========

  async uploadCertificateOfIncorporation(filePath: string): Promise<void> {
    if (this.entityType === 'incorporated-company' && this.locators.certificateOfIncorporation) {
      await this.uploadFile(this.locators.certificateOfIncorporation, filePath);
    }
  }

  async uploadArticlesOfIncorporation(filePath: string): Promise<void> {
    if (this.entityType === 'incorporated-company' && this.locators.articlesOfIncorporation) {
      await this.uploadFile(this.locators.articlesOfIncorporation, filePath);
    }
  }

  async uploadCompanyRegistration(filePath: string): Promise<void> {
    if (this.entityType === 'incorporated-company' && this.locators.companyRegistration) {
      await this.uploadFile(this.locators.companyRegistration, filePath);
    }
  }

  async uploadPartnershipAgreement(filePath: string): Promise<void> {
    if (this.entityType === 'partnership' && this.locators.partnershipAgreement) {
      await this.uploadFile(this.locators.partnershipAgreement, filePath);
    }
  }

  async uploadBusinessRegistration(filePath: string): Promise<void> {
    if (this.locators.businessRegistration) {
      await this.uploadFile(this.locators.businessRegistration, filePath);
    }
  }

  async uploadTaxComplianceCertificate(filePath: string): Promise<void> {
    if (this.locators.taxComplianceCertificate) {
      await this.uploadFile(this.locators.taxComplianceCertificate, filePath);
    }
  }

  async uploadIdentificationDocument(filePath: string): Promise<void> {
    if (this.entityType === 'sole-proprietorship' && this.locators.identificationDocument) {
      await this.uploadFile(this.locators.identificationDocument, filePath);
    }
  }

  // ========== Workflow Methods ==========

  /**
   * Upload all required documents based on entity type
   */
  async uploadRequiredDocuments(documentPaths: { [key: string]: string }): Promise<void> {
    console.log(`Uploading required documents for ${this.entityType}...`);

    const requiredDocs = ACCREDITATION_ENTITY_CONFIG[this.entityType].requiredDocuments;

    for (const docType of requiredDocs) {
      const filePath = documentPaths[docType];
      if (!filePath) {
        console.warn(`No file path provided for required document: ${docType}`);
        continue;
      }

      switch (docType) {
        case 'certificate-of-incorporation':
          await this.uploadCertificateOfIncorporation(filePath);
          break;
        case 'articles-of-incorporation':
          await this.uploadArticlesOfIncorporation(filePath);
          break;
        case 'company-registration':
          await this.uploadCompanyRegistration(filePath);
          break;
        case 'partnership-agreement':
          await this.uploadPartnershipAgreement(filePath);
          break;
        case 'business-registration':
          await this.uploadBusinessRegistration(filePath);
          break;
        case 'tax-compliance-certificate':
          await this.uploadTaxComplianceCertificate(filePath);
          break;
        case 'identification-document':
          await this.uploadIdentificationDocument(filePath);
          break;
        default:
          console.warn(`Unknown document type: ${docType}`);
      }

      // Wait between uploads
      await this.page.waitForTimeout(1000);
    }

    await this.waitForUploadComplete();
  }

  /**
   * Upload documents for incorporated company
   */
  async uploadIncorporatedCompanyDocuments(documentPaths: {
    certificateOfIncorporation: string;
    articlesOfIncorporation: string;
    companyRegistration: string;
    taxComplianceCertificate: string;
  }): Promise<void> {
    if (this.entityType !== 'incorporated-company') {
      throw new Error('This method is only for incorporated companies');
    }

    console.log('Uploading incorporated company documents...');

    await this.uploadCertificateOfIncorporation(documentPaths.certificateOfIncorporation);
    await this.uploadArticlesOfIncorporation(documentPaths.articlesOfIncorporation);
    await this.uploadCompanyRegistration(documentPaths.companyRegistration);
    await this.uploadTaxComplianceCertificate(documentPaths.taxComplianceCertificate);

    await this.waitForUploadComplete();
  }

  /**
   * Upload documents for partnership
   */
  async uploadPartnershipDocuments(documentPaths: {
    partnershipAgreement: string;
    businessRegistration: string;
    taxComplianceCertificate: string;
  }): Promise<void> {
    if (this.entityType !== 'partnership') {
      throw new Error('This method is only for partnerships');
    }

    console.log('Uploading partnership documents...');

    await this.uploadPartnershipAgreement(documentPaths.partnershipAgreement);
    await this.uploadBusinessRegistration(documentPaths.businessRegistration);
    await this.uploadTaxComplianceCertificate(documentPaths.taxComplianceCertificate);

    await this.waitForUploadComplete();
  }

  /**
   * Upload documents for sole proprietorship
   */
  async uploadSoleProprietorshipDocuments(documentPaths: {
    businessRegistration: string;
    taxComplianceCertificate: string;
    identificationDocument: string;
  }): Promise<void> {
    if (this.entityType !== 'sole-proprietorship') {
      throw new Error('This method is only for sole proprietorships');
    }

    console.log('Uploading sole proprietorship documents...');

    await this.uploadBusinessRegistration(documentPaths.businessRegistration);
    await this.uploadTaxComplianceCertificate(documentPaths.taxComplianceCertificate);
    await this.uploadIdentificationDocument(documentPaths.identificationDocument);

    await this.waitForUploadComplete();
  }

  // ========== Navigation Methods ==========

  async clickUpload(): Promise<void> {
    await this.clickElement(this.locators.uploadButton);
    await this.waitForUploadComplete();
  }

  async clickNext(): Promise<void> {
    await this.clickElement(this.locators.nextButton);
    await this.waitForNetworkIdle();
  }

  async clickBack(): Promise<void> {
    await this.clickElement(this.locators.backButton);
    await this.waitForNetworkIdle();
  }

  // ========== Verification Methods ==========

  async verifyDocumentUploaded(documentType: string): Promise<void> {
    console.log(`Verifying ${documentType} document is uploaded for ${this.entityType}...`);
    // Implementation would depend on how the UI shows uploaded documents
    // This is a placeholder for the verification logic
  }

  async verifyAllRequiredDocumentsUploaded(): Promise<void> {
    console.log(`Verifying all required documents are uploaded for ${this.entityType}...`);

    const requiredDocs = ACCREDITATION_ENTITY_CONFIG[this.entityType].requiredDocuments;
    
    for (const docType of requiredDocs) {
      await this.verifyDocumentUploaded(docType);
    }
  }

  async verifyUploadButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.locators.uploadButton);
  }

  async getRequiredDocuments(): string[] {
    return ACCREDITATION_ENTITY_CONFIG[this.entityType].requiredDocuments;
  }
}
