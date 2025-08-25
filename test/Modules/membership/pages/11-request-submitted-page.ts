/**
 * Request Submitted Page Object
 * Represents the confirmation page shown after a membership request is submitted successfully
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class RequestSubmittedPage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('requestSubmitted', entityType);
    console.log(`🏗️  RequestSubmittedPage created for ${entityType} entity`);
  }
  /**
   * Verifies that the request submitted confirmation page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    console.log('✅ Verifying that request submitted confirmation page is loaded...');
    try {
      // Based on actual page structure: <h4>Membership Request Submitted</h4>
      const confirmationSelectors = [
        'h4:has-text("Membership Request Submitted")',
        'text=Membership Request Submitted',
        '.white-card h4:has-text("Membership Request Submitted")',
        'h4:has-text("Request Submitted")',
        'text=Your request JDXP membership has been received'
      ];

      let pageLoaded = false;
      for (const selector of confirmationSelectors) {
        try {
          await this.page.waitForSelector(selector, { timeout: 5000 });
          console.log(`✅ Request submitted page verified as loaded using selector: ${selector}`);
          pageLoaded = true;
          break;
        } catch (error) {
          // Continue to next selector
        }
      }

      if (!pageLoaded) {
        throw new Error('Could not verify request submitted page is loaded');
      }
    } catch (error) {
      console.error('Failed to verify request submitted page:', error);
      throw error;
    }
  }

  /**
   * Verifies the confirmation message on the page
   * @param expectedMessage The expected confirmation message
   */
  async verifyConfirmationMessage(expectedMessage: string): Promise<void> {
    console.log(`✅ Verifying confirmation message: "${expectedMessage}"`);
    try {
      const messageElement = this.page.locator(`text=${expectedMessage}`);
      await messageElement.waitFor({ state: 'visible', timeout: 30000 });
      console.log('✅ Confirmation message verified successfully');
    } catch (error) {
      console.error(`❌ Failed to verify confirmation message: "${expectedMessage}"`, error);
      throw error;
    }
  }

  /**
   * Gets the reference number displayed on the page
   * @returns The reference number as a string
   */
  async getReferenceNumber(): Promise<string> {
    console.log('🔍 Getting reference number from page...');
    try {
      // Based on actual HTML structure: <p class="display-6">U4JPPKR1SXFHDG</p>
      console.log('🔍 Looking for reference number using actual page structure...');

      // Method 1: Try the exact selector from the actual HTML
      const specificSelectors = [
        'p.display-6',  // <p class="display-6">
        '.alert-success p.display-6',  // More specific
        '.alert-success .display-6',   // Alternative
        'h6:has-text("Reference number:") + p',  // Following the h6
        '.alert-success h6 + p'  // p after h6 in alert-success
      ];

      let referenceNumber = '';

      for (const selector of specificSelectors) {
        try {
          const element = this.page.locator(selector);
          if (await element.isVisible({ timeout: 5000 })) {
            const text = await element.textContent();
            if (text && text.trim()) {
              referenceNumber = text.trim();
              console.log(`✅ Found reference number using selector ${selector}: ${referenceNumber}`);
              break;
            }
          }
        } catch (error) {
          console.log(`⚠️ Selector ${selector} failed:`, error);
        }
      }

      // Method 2: If specific selectors fail, try pattern matching
      if (!referenceNumber) {
        console.log('🔍 Method 2: Looking for alphanumeric pattern in page content');
        const allText = await this.page.locator('body').textContent() || '';
        console.log('📄 Page content length:', allText.length);

        // Look for 14-character alphanumeric reference number pattern
        const exactPattern = /\b([A-Z0-9]{14})\b/;
        const exactMatch = allText.match(exactPattern);
        if (exactMatch && exactMatch[1]) {
          referenceNumber = exactMatch[1].trim();
          console.log(`✅ Found exact 14-character reference number: ${referenceNumber}`);
        } else {
          // Try other patterns for reference numbers
          const patterns = [
            /Reference\s*(?:number|#)?\s*[:=]?\s*([A-Z0-9-]{8,})/, // Reference number: XXX
            /\b([A-Z0-9]{10,20})\b/, // Any 10-20 character alphanumeric
            /\b([A-Z0-9-]{8,})\b/ // Any 8+ character alphanumeric with possible hyphens
          ];

          for (const pattern of patterns) {
            const matches = allText.match(pattern);
            if (matches && matches[1]) {
              referenceNumber = matches[1].trim();
              console.log(`✅ Found reference number using pattern: ${referenceNumber}`);
              break;
            }
          }
        }
      }

      // Method 3: Take a screenshot for debugging
      await this.page.screenshot({ path: 'reference-number-page.png' });
      console.log('📸 Screenshot saved as reference-number-page.png');

      // If we still don't have a reference number, throw an error
      if (!referenceNumber) {
        console.error('❌ No reference number found using any method');
        throw new Error('No reference number found on the page. Please check the page content and selectors.');
      }

      console.log(`✅ Final reference number (${referenceNumber.length} chars): ${referenceNumber}`);
      return referenceNumber;
    } catch (error: any) {
      console.error('❌ Failed to get reference number:', error);
      // Take a screenshot for debugging
      try {
        await this.page.screenshot({ path: 'reference-number-error.png' });
        console.log('📸 Error screenshot saved as reference-number-error.png');
      } catch (screenshotError) {
        console.error('❌ Failed to take error screenshot:', screenshotError);
      }
      // Rethrow the error
      const errorMessage = error.message || 'Unknown error';
      throw new Error(`Failed to get reference number: ${errorMessage}`);
    }
  }
}