/**
 * Address Helper - Universal Solution for JDXP Address Logic
 * 
 * CRITICAL PATTERNS:
 * 1. Essential Flow: Use "Same as Primary" to minimize required fields
 * 2. Local Representative: MUST use Jamaica parishes (not Canadian provinces)
 * 3. Geographic Requirements: Different address types have different country requirements
 */

import { Page } from '@playwright/test';

export class AddressHelper {
  /**
   * Jamaica parish values for Local Representative addresses
   * Local Representatives MUST be located in Jamaica
   */
  static readonly JAMAICA_PARISHES = [
    { value: '0: 13', text: 'Clarendon' },
    { value: '1: 09', text: 'Hanover' },
    { value: '2: 01', text: 'Kingston' },
    { value: '3: 12', text: 'Manchester' },
    { value: '4: 04', text: 'Portland' },
    { value: '5: 02', text: 'Saint Andrew' },    // Recommended default
    { value: '6: 06', text: 'Saint Ann' },
    { value: '7: 14', text: 'Saint Catherine' },
    { value: '8: 11', text: 'Saint Elizabeth' },
    { value: '9: 08', text: 'Saint James' },
    { value: '10: 05', text: 'Saint Mary' },
    { value: '11: 03', text: 'Saint Thomas' },
    { value: '12: 07', text: 'Trelawny' },
    { value: '13: 10', text: 'Westmoreland' }
  ];

  /**
   * Common country values used in JDXP addresses
   */
  static readonly COUNTRIES = {
    CANADA: '40: CAN',
    JAMAICA: '40: JAM',
    USA: '40: USA'
  };

  /**
   * Canadian provinces/territories for primary business addresses
   */
  static readonly CANADIAN_PROVINCES = [
    { value: '6: ON', text: 'Ontario' },
    { value: '7: QC', text: 'Quebec' },
    { value: '8: BC', text: 'British Columbia' },
    { value: '9: AB', text: 'Alberta' },
    { value: '10: MB', text: 'Manitoba' },
    { value: '11: SK', text: 'Saskatchewan' },
    { value: '12: NS', text: 'Nova Scotia' },
    { value: '13: NB', text: 'New Brunswick' },
    { value: '14: NL', text: 'Newfoundland and Labrador' },
    { value: '15: PE', text: 'Prince Edward Island' },
    { value: '16: NT', text: 'Northwest Territories' },
    { value: '17: NU', text: 'Nunavut' },
    { value: '18: YT', text: 'Yukon' }
  ];

  /**
   * Handle "Same as Primary" checkbox logic
   * Essential flows should use this to minimize required fields
   * 
   * @param page - Playwright page object
   * @param sameAsPrimary - Whether to check the "Same as Primary" checkbox
   * @param context - Context for logging
   */
  static async setSameAsPrimary(page: Page, sameAsPrimary: boolean, context: string = ''): Promise<void> {
    if (sameAsPrimary) {
      try {
        // Look for various "Same as Primary" checkbox patterns
        const checkboxSelectors = [
          'input[type="checkbox"]',
          'input[id*="sameAsPrimary"]',
          'input[name*="sameAsPrimary"]'
        ];

        let checkboxFound = false;
        
        for (const selector of checkboxSelectors) {
          const checkboxes = page.locator(selector);
          const count = await checkboxes.count();
          
          for (let i = 0; i < count; i++) {
            const checkbox = checkboxes.nth(i);
            const label = await checkbox.locator('..').textContent() || '';
            
            if (label.toLowerCase().includes('same as primary')) {
              await checkbox.check();
              console.log(`✅ ${context} Checked "Same as Primary" checkbox`);
              checkboxFound = true;
              break;
            }
          }
          
          if (checkboxFound) break;
        }
        
        if (!checkboxFound) {
          console.log(`⚠️ ${context} "Same as Primary" checkbox not found - may not be available for this form`);
        }
        
      } catch (error) {
        console.log(`⚠️ ${context} Could not set "Same as Primary": ${error.message}`);
      }
    }
  }

  /**
   * Select Jamaica parish for Local Representative
   * Local Representatives MUST be located in Jamaica
   * 
   * @param page - Playwright page object
   * @param parishValue - Jamaica parish value (e.g., "5: 02" for Saint Andrew)
   * @param context - Context for logging
   */
  static async selectJamaicaParish(page: Page, parishValue: string, context: string = ''): Promise<void> {
    try {
      // Common selectors for region/state/parish dropdowns
      const regionSelectors = [
        'select[id*="region"]',
        'select[id*="state"]',
        'select[id*="parish"]',
        'select[name*="region"]',
        'select[name*="state"]'
      ];

      let regionSelected = false;
      
      for (const selector of regionSelectors) {
        try {
          const dropdown = page.locator(selector);
          if (await dropdown.count() > 0 && await dropdown.isVisible()) {
            await dropdown.selectOption(parishValue);
            console.log(`📝 ${context} Selected Jamaica Parish: ${parishValue}`);
            regionSelected = true;
            break;
          }
        } catch (error) {
          // Try next selector
          continue;
        }
      }
      
      if (!regionSelected) {
        throw new Error(`Could not find region/parish dropdown for ${context}`);
      }
      
    } catch (error) {
      console.error(`❌ ${context} Failed to select Jamaica parish:`, error);
      throw error;
    }
  }

  /**
   * Get available parish/region options from dropdown
   * Useful for debugging geographic requirements
   * 
   * @param page - Playwright page object
   * @param context - Context for logging
   * @returns Promise<Array<{value: string, text: string}>> available options
   */
  static async getAvailableRegions(page: Page, context: string = ''): Promise<Array<{value: string, text: string}>> {
    try {
      const regionSelectors = [
        'select[id*="region"]',
        'select[id*="state"]',
        'select[id*="parish"]'
      ];

      for (const selector of regionSelectors) {
        try {
          const dropdown = page.locator(selector);
          if (await dropdown.count() > 0 && await dropdown.isVisible()) {
            const options = await dropdown.locator('option').all();
            const regions = [];
            
            for (const option of options) {
              const value = await option.getAttribute('value') || '';
              const text = await option.textContent() || '';
              
              if (value && text.trim()) {
                regions.push({ value, text: text.trim() });
              }
            }
            
            console.log(`🔍 ${context} Available regions:`, regions);
            return regions;
          }
        } catch (error) {
          continue;
        }
      }
      
      return [];
      
    } catch (error) {
      console.log(`⚠️ ${context} Could not retrieve region options: ${error.message}`);
      return [];
    }
  }

  /**
   * Validate that Local Representative address uses Jamaica
   * 
   * @param addressData - Address data object
   * @returns boolean indicating if address is valid for Local Rep
   */
  static validateLocalRepresentativeAddress(addressData: any): boolean {
    // Local Representative must be in Jamaica
    if (addressData.country && addressData.country !== this.COUNTRIES.JAMAICA) {
      console.error(`❌ Local Representative must be in Jamaica, got: ${addressData.country}`);
      return false;
    }

    // Region must be a Jamaica parish
    if (addressData.region) {
      const validParish = this.JAMAICA_PARISHES.some(parish => parish.value === addressData.region);
      if (!validParish) {
        console.error(`❌ Local Representative region must be a Jamaica parish, got: ${addressData.region}`);
        return false;
      }
    }

    return true;
  }

  /**
   * Get recommended default values for different address types
   */
  static getDefaultAddressValues(addressType: 'primary' | 'mailing' | 'localRep' | 'companyRep') {
    switch (addressType) {
      case 'primary':
        return {
          country: this.COUNTRIES.CANADA,
          region: '6: ON', // Ontario
          city: 'Toronto',
          postalCode: 'M5H2Y4'
        };
        
      case 'localRep':
        return {
          country: this.COUNTRIES.JAMAICA,
          region: '5: 02', // Saint Andrew
          city: 'Kingston',
          postalCode: '12345'
        };
        
      case 'mailing':
      case 'companyRep':
        return {
          sameAsPrimary: true // Use primary address for essential flows
        };
        
      default:
        return {};
    }
  }

  /**
   * Address type requirements and validation rules
   */
  static readonly ADDRESS_REQUIREMENTS = {
    PRIMARY_BUSINESS: {
      description: 'Company\'s primary business address',
      countryRequirement: 'Company registration country',
      example: 'Canadian company = Canadian address'
    },
    MAILING: {
      description: 'Mailing address for correspondence',
      countryRequirement: 'Any country, can be same as primary',
      example: 'Often same as primary for essential flows'
    },
    LOCAL_REPRESENTATIVE: {
      description: 'Local representative address in Jamaica',
      countryRequirement: 'MUST be Jamaica',
      example: 'Foreign companies need Jamaica-based local rep'
    },
    COMPANY_REPRESENTATIVE: {
      description: 'Company representative address',
      countryRequirement: 'Any country, often same as primary',
      example: 'Can be same as primary for essential flows'
    }
  };
}

/**
 * USAGE EXAMPLES:
 * 
 * // Set "Same as Primary" for essential flows
 * await AddressHelper.setSameAsPrimary(page, true, 'Mailing Address');
 * 
 * // Select Jamaica parish for Local Representative
 * await AddressHelper.selectJamaicaParish(page, '5: 02', 'Local Representative');
 * 
 * // Get available regions for debugging
 * const regions = await AddressHelper.getAvailableRegions(page, 'Local Rep');
 * 
 * // Validate Local Rep address
 * const isValid = AddressHelper.validateLocalRepresentativeAddress({
 *   country: '40: JAM',
 *   region: '5: 02'
 * });
 * 
 * // Get default values
 * const defaults = AddressHelper.getDefaultAddressValues('localRep');
 */
