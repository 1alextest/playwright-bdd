/**
 * Date Picker Helper - Universal Solution for JDXP Date Pickers
 * 
 * CRITICAL PATTERN: All JDXP date pickers use 1-based month values without zero-padding
 * - January = "1" (not "01" or "0")
 * - June = "6" (not "06" or "5") 
 * - December = "12" (not "11")
 * 
 * This helper eliminates the need to re-implement date picker logic in every form.
 */

import { Page } from '@playwright/test';

export class DatePickerHelper {
  /**
   * Universal date picker handler for all JDXP forms
   * Handles the month format requirement: "6" not "06"
   * 
   * @param page - Playwright page object
   * @param dateString - Date in YYYY-MM-DD format (e.g., "2030-06-30")
   * @param context - Context for logging (e.g., "Certificate Expiry", "ID Expiry")
   */
  static async fillDate(page: Page, dateString: string, context: string = ''): Promise<void> {
    if (!dateString || !dateString.includes('-')) {
      throw new Error(`Invalid date format: ${dateString}. Expected YYYY-MM-DD format.`);
    }

    const [yearStr, monthStr, dayStr] = dateString.split('-');
    
    // CRITICAL: Use 1-based month without padding
    const month = parseInt(monthStr).toString(); // "06" -> "6"
    const year = yearStr;
    const day = parseInt(dayStr).toString(); // Remove leading zeros from day

    console.log(`🔍 ${context} Date Picker - Selecting: month="${month}", year="${year}", day="${day}"`);

    try {
      // Select year first (helps with validation)
      await page.getByLabel('Select year').selectOption(year);
      console.log(`✅ ${context} - Year selected: ${year}`);
      
      // Select month with correct format (this is the critical fix)
      await page.getByLabel('Select month').selectOption(month);
      console.log(`✅ ${context} - Month selected: ${month}`);
      
      // Select day
      await page.getByText(day, { exact: true }).first().click();
      console.log(`✅ ${context} - Day selected: ${day}`);
      
      console.log(`✅ ${context} Date filled successfully: ${dateString} -> ${month}/${day}/${year}`);
      
    } catch (error) {
      console.error(`❌ ${context} Date picker failed:`, error);
      throw new Error(`Failed to fill date ${dateString} in ${context}: ${error.message}`);
    }
  }

  /**
   * Alternative date picker method with fallback month formats
   * Use this if the simple method fails for any specific form
   * 
   * @param page - Playwright page object
   * @param dateString - Date in YYYY-MM-DD format
   * @param context - Context for logging
   */
  static async fillDateWithFallback(page: Page, dateString: string, context: string = ''): Promise<void> {
    const [yearStr, monthStr, dayStr] = dateString.split('-');
    
    // Try different month formats in order of likelihood
    const monthFormats = [
      parseInt(monthStr).toString(),               // "6" (1-based, no padding) - MOST LIKELY
      monthStr,                                    // "06" (zero-padded)
      (parseInt(monthStr) - 1).toString(),         // "5" (0-based)
      String(parseInt(monthStr) - 1).padStart(2, '0') // "05" (0-based, padded)
    ];
    
    const year = yearStr;
    const day = parseInt(dayStr).toString();

    console.log(`🔍 ${context} Date Picker (Fallback) - trying month formats: ${monthFormats.join(', ')}`);

    // Select year first
    await page.getByLabel('Select year').selectOption(year);

    // Try different month formats
    let monthSelected = false;
    let selectedMonth = '';
    
    for (const monthFormat of monthFormats) {
      try {
        await page.getByLabel('Select month').selectOption(monthFormat, { timeout: 3000 });
        console.log(`✅ ${context} - Successfully selected month: "${monthFormat}"`);
        selectedMonth = monthFormat;
        monthSelected = true;
        break;
      } catch (error) {
        console.log(`❌ ${context} - Month format "${monthFormat}" failed`);
      }
    }

    if (!monthSelected) {
      throw new Error(`Failed to select month for ${context} date: ${dateString}. Tried formats: ${monthFormats.join(', ')}`);
    }

    // Select day
    await page.getByText(day, { exact: true }).first().click();

    console.log(`✅ ${context} Date filled with fallback: ${dateString} -> ${selectedMonth}/${day}/${year}`);
  }

  /**
   * Validate date format before processing
   * 
   * @param dateString - Date string to validate
   * @returns boolean indicating if format is valid
   */
  static isValidDateFormat(dateString: string): boolean {
    if (!dateString || typeof dateString !== 'string') {
      return false;
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(dateString)) {
      return false;
    }

    const [year, month, day] = dateString.split('-').map(Number);
    
    // Basic validation
    if (year < 1900 || year > 2100) return false;
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;

    return true;
  }

  /**
   * Get current date in YYYY-MM-DD format for testing
   * 
   * @param yearsFromNow - Number of years to add/subtract from current date
   * @returns Date string in YYYY-MM-DD format
   */
  static getTestDate(yearsFromNow: number = 0): string {
    const date = new Date();
    date.setFullYear(date.getFullYear() + yearsFromNow);
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  }
}

/**
 * USAGE EXAMPLES:
 * 
 * // Basic usage (recommended for most cases)
 * await DatePickerHelper.fillDate(page, "2030-06-30", "Certificate Expiry");
 * 
 * // With fallback (if basic method fails)
 * await DatePickerHelper.fillDateWithFallback(page, "2030-06-30", "ID Expiry");
 * 
 * // Validation
 * if (DatePickerHelper.isValidDateFormat(dateString)) {
 *   await DatePickerHelper.fillDate(page, dateString, context);
 * }
 * 
 * // Generate test dates
 * const futureDate = DatePickerHelper.getTestDate(5); // 5 years from now
 */
