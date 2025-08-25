/**
 * Form Helpers - Centralized Export
 * 
 * This file exports all form helper utilities to break the cycle of 
 * re-implementing the same fixes across multiple forms.
 * 
 * Import these helpers in your page objects and step definitions
 * instead of copy-pasting date picker, country selection, and address logic.
 */

export { DatePickerHelper } from './date-picker-helper';
export { CountryOfIssueHelper } from './country-of-issue-helper';
export { AddressHelper } from './address-helper';

/**
 * QUICK REFERENCE - Import and Use These Helpers
 * 
 * ```typescript
 * import { DatePickerHelper, CountryOfIssueHelper, AddressHelper } from '../../../utils/form-helpers';
 * 
 * // Date picker (works for all forms)
 * await DatePickerHelper.fillDate(page, "2030-06-30", "Certificate Expiry");
 * 
 * // Country of Issue (gracefully handles optional fields)
 * await CountryOfIssueHelper.selectCountryOfIssue(page, locator, "40: CAN", "Primary Contact");
 * 
 * // Address logic (handles "Same as Primary" and Jamaica parishes)
 * await AddressHelper.setSameAsPrimary(page, true, "Mailing Address");
 * await AddressHelper.selectJamaicaParish(page, "5: 02", "Local Representative");
 * ```
 * 
 * CRITICAL PATTERNS SOLVED:
 * ✅ Date Picker Month Format: "6" not "06"
 * ✅ Country of Issue Optional: Graceful handling for Driver's License
 * ✅ Local Rep Geography: Must use Jamaica parishes
 * ✅ Address Logic: "Same as Primary" for essential flows
 * 
 * BEFORE DEBUGGING ANY FORM ISSUE:
 * 1. Check if the pattern exists in these helpers
 * 2. Use the helper instead of implementing custom logic
 * 3. Update the helper if you discover a new pattern
 * 4. Reference docs/PLAYWRIGHT-BDD-SOLUTIONS-GUIDE.md
 */

/**
 * Common form patterns and their solutions
 */
export const FORM_PATTERNS = {
  DATE_PICKER: {
    issue: 'Month format mismatch',
    solution: 'Use DatePickerHelper.fillDate() with 1-based month values',
    affectedForms: ['Member Details', 'Primary Contact', 'Local Representative', 'Company Representative']
  },
  
  COUNTRY_OF_ISSUE: {
    issue: 'Optional field for Driver\'s License ID type',
    solution: 'Use CountryOfIssueHelper.selectCountryOfIssue() with graceful error handling',
    affectedForms: ['Primary Contact', 'Local Representative', 'Company Representative']
  },
  
  LOCAL_REP_GEOGRAPHY: {
    issue: 'Must use Jamaica parishes, not Canadian provinces',
    solution: 'Use AddressHelper.selectJamaicaParish() with Jamaica parish values',
    affectedForms: ['Local Representative']
  },
  
  ADDRESS_LOGIC: {
    issue: 'Essential vs Complete flow address requirements',
    solution: 'Use AddressHelper.setSameAsPrimary() for essential flows',
    affectedForms: ['Member Details', 'Primary Contact', 'Company Representative']
  }
};

/**
 * Form-specific helper usage guide
 */
export const FORM_HELPER_USAGE = {
  MEMBER_DETAILS: {
    dateFields: ['Certificate Expiry Date'],
    addressFields: ['Primary Business Address', 'Mailing Address'],
    helpers: ['DatePickerHelper', 'AddressHelper']
  },
  
  PRIMARY_CONTACT: {
    dateFields: ['ID Expiry Date'],
    optionalFields: ['Country of Issue'],
    addressFields: ['Contact Address'],
    helpers: ['DatePickerHelper', 'CountryOfIssueHelper', 'AddressHelper']
  },
  
  LOCAL_REPRESENTATIVE: {
    dateFields: ['ID Expiry Date'],
    optionalFields: ['Country of Issue'],
    addressFields: ['Local Rep Address (Jamaica)'],
    helpers: ['DatePickerHelper', 'CountryOfIssueHelper', 'AddressHelper'],
    criticalRequirements: ['MUST use Jamaica parishes']
  },
  
  COMPANY_REPRESENTATIVE: {
    dateFields: ['ID Expiry Date'],
    optionalFields: ['Country of Issue'],
    addressFields: ['Company Rep Address'],
    helpers: ['DatePickerHelper', 'CountryOfIssueHelper', 'AddressHelper']
  }
};

/**
 * Migration guide for existing forms
 */
export const MIGRATION_STEPS = [
  '1. Import helpers: import { DatePickerHelper, CountryOfIssueHelper, AddressHelper } from "form-helpers"',
  '2. Replace date picker logic with DatePickerHelper.fillDate()',
  '3. Replace Country of Issue logic with CountryOfIssueHelper.selectCountryOfIssue()',
  '4. Replace address logic with AddressHelper methods',
  '5. Remove custom implementations and use standardized helpers',
  '6. Test all affected forms to ensure consistency'
];
