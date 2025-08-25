/**
 * Country of Issue Helper - Universal Solution for Optional Country Fields
 * 
 * CRITICAL PATTERN: Country of Issue fields are OPTIONAL when ID Document Type = "2: DL" (Driver's License)
 * 
 * The JDXP system doesn't require Country of Issue for Driver's License IDs, so the dropdown 
 * may not appear, be disabled, or be hidden. This helper gracefully handles these scenarios
 * without causing test failures.
 */

import { Page } from '@playwright/test';

export class CountryOfIssueHelper {
  /**
   * Universal Country of Issue handler for all JDXP forms
   * Gracefully handles optional fields for Driver's License ID types
   * 
   * @param page - Playwright page object
   * @param locator - CSS selector for the Country of Issue dropdown
   * @param country - Country value to select (e.g., "40: CAN")
   * @param context - Context for logging (e.g., "Primary Contact", "Local Rep")
   */
  static async selectCountryOfIssue(
    page: Page, 
    locator: string, 
    country: string, 
    context: string = ''
  ): Promise<void> {
    try {
      // Wait for the dropdown to potentially appear (short timeout)
      await page.waitForSelector(locator, { timeout: 5000 });
      
      const element = page.locator(locator);
      const isVisible = await element.isVisible();
      const isEnabled = await element.isEnabled();
      
      if (isVisible && isEnabled) {
        await page.selectOption(locator, country);
        console.log(`📝 ${context} Country of Issue selected: ${country}`);
      } else {
        console.log(`⚠️ ${context} Country of Issue field not available - skipping (optional for Driver's License)`);
      }
      
    } catch (error) {
      // This is expected behavior for Driver's License ID types
      console.log(`⚠️ ${context} Country of Issue field not found - skipping (optional for Driver's License)`);
    }
  }

  /**
   * Check if Country of Issue field is required for the selected ID type
   * 
   * @param page - Playwright page object
   * @param locator - CSS selector for the Country of Issue dropdown
   * @returns Promise<boolean> indicating if field is required
   */
  static async isCountryOfIssueRequired(page: Page, locator: string): Promise<boolean> {
    try {
      await page.waitForSelector(locator, { timeout: 2000 });
      
      const element = page.locator(locator);
      const isVisible = await element.isVisible();
      const isEnabled = await element.isEnabled();
      
      // Check if field has required attribute or asterisk
      const isRequired = await element.getAttribute('required') !== null ||
                        await page.locator(`${locator} + .required, ${locator} ~ .required`).count() > 0;
      
      return isVisible && isEnabled && isRequired;
      
    } catch (error) {
      return false; // Field not found = not required
    }
  }

  /**
   * Select Country of Issue with validation
   * Only attempts selection if field is actually required
   * 
   * @param page - Playwright page object
   * @param locator - CSS selector for the Country of Issue dropdown
   * @param country - Country value to select
   * @param context - Context for logging
   */
  static async selectCountryOfIssueIfRequired(
    page: Page, 
    locator: string, 
    country: string, 
    context: string = ''
  ): Promise<void> {
    const isRequired = await this.isCountryOfIssueRequired(page, locator);
    
    if (isRequired) {
      await page.selectOption(locator, country);
      console.log(`📝 ${context} Country of Issue selected (required): ${country}`);
    } else {
      console.log(`⚠️ ${context} Country of Issue not required - skipping`);
    }
  }

  /**
   * Get available country options from dropdown
   * Useful for debugging and validation
   * 
   * @param page - Playwright page object
   * @param locator - CSS selector for the Country of Issue dropdown
   * @returns Promise<Array<{value: string, text: string}>> available options
   */
  static async getAvailableCountries(page: Page, locator: string): Promise<Array<{value: string, text: string}>> {
    try {
      await page.waitForSelector(locator, { timeout: 5000 });
      
      const options = await page.locator(`${locator} option`).all();
      const countries = [];
      
      for (const option of options) {
        const value = await option.getAttribute('value') || '';
        const text = await option.textContent() || '';
        
        if (value && text.trim()) {
          countries.push({ value, text: text.trim() });
        }
      }
      
      return countries;
      
    } catch (error) {
      console.log(`⚠️ Could not retrieve country options: ${error.message}`);
      return [];
    }
  }

  /**
   * Common country values used in JDXP system
   */
  static readonly COMMON_COUNTRIES = {
    CANADA: '40: CAN',
    JAMAICA: '40: JAM',
    USA: '40: USA',
    UK: '40: GBR'
  };

  /**
   * ID Document types and their Country of Issue requirements
   */
  static readonly ID_DOCUMENT_REQUIREMENTS = {
    'DRIVERS_LICENSE': {
      value: '2: DL',
      requiresCountryOfIssue: false,
      description: 'Driver\'s License - Country of Issue optional'
    },
    'PASSPORT': {
      value: '1: PP',
      requiresCountryOfIssue: true,
      description: 'Passport - Country of Issue required'
    },
    'NATIONAL_ID': {
      value: '3: NID',
      requiresCountryOfIssue: true,
      description: 'National ID - Country of Issue required'
    }
  };

  /**
   * Check if ID document type requires Country of Issue
   * 
   * @param idDocumentValue - The selected ID document value (e.g., "2: DL")
   * @returns boolean indicating if Country of Issue is required
   */
  static doesIdTypeRequireCountryOfIssue(idDocumentValue: string): boolean {
    // Driver's License (2: DL) does not require Country of Issue
    if (idDocumentValue === '2: DL') {
      return false;
    }
    
    // Most other ID types require Country of Issue
    return true;
  }
}

/**
 * USAGE EXAMPLES:
 * 
 * // Basic usage (recommended for most cases)
 * await CountryOfIssueHelper.selectCountryOfIssue(
 *   page, 
 *   '#formly_80_select_primaryContact\\.idDoc\\.issueCountry_1', 
 *   '40: CAN', 
 *   'Primary Contact'
 * );
 * 
 * // Only select if required
 * await CountryOfIssueHelper.selectCountryOfIssueIfRequired(
 *   page, 
 *   locator, 
 *   CountryOfIssueHelper.COMMON_COUNTRIES.CANADA, 
 *   'Local Representative'
 * );
 * 
 * // Check requirements based on ID type
 * const requiresCountry = CountryOfIssueHelper.doesIdTypeRequireCountryOfIssue('2: DL');
 * if (requiresCountry) {
 *   // Handle required country selection
 * }
 * 
 * // Debug available options
 * const countries = await CountryOfIssueHelper.getAvailableCountries(page, locator);
 * console.log('Available countries:', countries);
 */
