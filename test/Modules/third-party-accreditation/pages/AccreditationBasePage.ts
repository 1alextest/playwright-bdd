import { Page, Locator, expect } from '@playwright/test';
import { AccreditationEntityType } from '../config/entity-types';

/**
 * Base Page for Third-Party Accreditation module
 * Provides common functionality for all accreditation page objects
 */
export abstract class AccreditationBasePage {
  protected page: Page;
  protected entityType: AccreditationEntityType;

  constructor(page: Page, entityType: AccreditationEntityType) {
    this.page = page;
    this.entityType = entityType;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Wait for an element to be visible using locator string
   */
  async waitForElement(locatorString: string, timeout: number = 30000): Promise<void> {
    const locator = this.page.locator(locatorString);
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Get a Playwright locator from locator string
   */
  protected getLocator(locatorString: string): Locator {
    return this.page.locator(locatorString);
  }

  /**
   * Fill a text input using locator string
   */
  async fillInput(locatorString: string, value: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await locator.fill(value);
  }

  /**
   * Fill a textarea using locator string
   */
  async fillTextarea(locatorString: string, value: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await locator.fill(value);
  }

  /**
   * Click an element using locator string
   */
  async clickElement(locatorString: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await locator.click();
  }

  /**
   * Select an option from dropdown using locator string
   */
  async selectOption(locatorString: string, value: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await locator.selectOption(value);
  }

  /**
   * Check a checkbox using locator string
   */
  async checkCheckbox(locatorString: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await locator.check();
  }

  /**
   * Upload a file using locator string
   */
  async uploadFile(locatorString: string, filePath: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await locator.setInputFiles(filePath);
  }

  /**
   * Verify element is visible using locator string
   */
  async verifyElementVisible(locatorString: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await expect(locator).toBeVisible();
  }

  /**
   * Verify element contains text using locator string
   */
  async verifyElementText(locatorString: string, expectedText: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await expect(locator).toContainText(expectedText);
  }

  /**
   * Get text content from element using locator string
   */
  async getElementText(locatorString: string): Promise<string> {
    const locator = this.getLocator(locatorString);
    return await locator.textContent() || '';
  }

  /**
   * Wait for page to load (override in specific pages)
   */
  abstract verifyPageLoaded(): Promise<void>;

  /**
   * Get current entity type
   */
  getEntityType(): AccreditationEntityType {
    return this.entityType;
  }

  /**
   * Take screenshot for debugging
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: `test-results/screenshots/accreditation-${name}-${this.entityType}.png`,
      fullPage: true 
    });
  }

  /**
   * Wait for network to be idle
   */
  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Scroll element into view
   */
  async scrollToElement(locatorString: string): Promise<void> {
    const locator = this.getLocator(locatorString);
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Wait for file upload to complete
   */
  async waitForUploadComplete(): Promise<void> {
    // Wait for any upload progress indicators to disappear
    await this.page.waitForTimeout(2000);
    await this.waitForNetworkIdle();
  }

  /**
   * Verify required fields are filled
   */
  async verifyRequiredFieldsFilled(requiredFields: string[]): Promise<void> {
    for (const field of requiredFields) {
      const locator = this.getLocator(field);
      await expect(locator).not.toBeEmpty();
    }
  }
}
