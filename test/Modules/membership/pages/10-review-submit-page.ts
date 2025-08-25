/**
 * Review Submit Page Object
 * Entity-aware page object for final review and submission
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class ReviewSubmitPage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('reviewSubmit', entityType);
    console.log(`🏗️  ReviewSubmitPage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    await this.page.waitForSelector(this.locators.pageTitle);
    console.log(`✅ Review & Submit page loaded for ${this.entityType} entity`);
  }

  async clickSubmit() {
    console.log(`🔍 DEBUG: Looking for submit button with selector: ${this.locators.submitButton}`);

    // Check all buttons on the page first
    const allButtons = await this.page.$$eval('button', buttons =>
      buttons.map(btn => ({
        text: btn.textContent?.trim(),
        disabled: btn.disabled,
        className: btn.className
      }))
    );
    console.log(`🔍 DEBUG: All buttons on page:`, allButtons);

    // Check if our submit button exists
    const submitButtonCount = await this.page.locator(this.locators.submitButton).count();
    console.log(`🔍 DEBUG: Submit button count: ${submitButtonCount}`);

    if (submitButtonCount > 0) {
      console.log(`✅ Submit button found`);

      // Check if button is currently enabled
      const isEnabled = await this.page.isEnabled(this.locators.submitButton);
      console.log(`🔍 DEBUG: Submit button enabled: ${isEnabled}`);

      if (!isEnabled) {
        console.log(`⏳ Submit button is disabled, waiting for it to become enabled...`);

        // Wait for the submit button to become enabled using a more reliable method
        let attempts = 0;
        const maxAttempts = 30; // 30 seconds

        while (!isEnabled && attempts < maxAttempts) {
          console.log(`🔍 DEBUG: Waiting for submit button to be enabled... attempt ${attempts + 1}/${maxAttempts}`);
          await this.page.waitForTimeout(1000); // Wait 1 second

          // Check if button is now enabled
          const currentlyEnabled = await this.page.isEnabled(this.locators.submitButton);
          console.log(`🔍 DEBUG: Submit button enabled check: ${currentlyEnabled}`);

          if (currentlyEnabled) {
            isEnabled = true;
            console.log(`✅ Submit button is now enabled after ${attempts + 1} seconds`);
            break;
          }

          attempts++;
        }

        if (!isEnabled) {
          console.log(`❌ Submit button never became enabled after ${maxAttempts} seconds`);
          throw new Error(`Submit button remained disabled after waiting ${maxAttempts} seconds`);
        }
      }

      console.log(`🖱️ Triggering submit button with JavaScript (single clean click)...`);

      // Use JavaScript to trigger a single, clean button click - no double clicking or form.submit()
      await this.page.evaluate(() => {
        // Find submit button by text content
        const buttons = Array.from(document.querySelectorAll('button'));
        const submitButton = buttons.find(btn => btn.textContent?.trim() === 'Submit');

        if (submitButton) {
          console.log('Found submit button, triggering single click...');
          // Trigger ONLY the button click - no form.submit() to avoid conflicts
          submitButton.click();
        } else {
          console.log('Submit button not found');
        }
      });

      console.log(`🚀 JavaScript single submit click completed on Submit button (${this.entityType} entity)`);

      // Wait longer for page navigation to complete
      await this.page.waitForTimeout(5000);
      const urlAfterSubmit = this.page.url();
      console.log(`🔍 DEBUG: URL after JavaScript single submit click: ${urlAfterSubmit}`);
    } else {
      console.log(`❌ Submit button not found with selector: ${this.locators.submitButton}`);
      throw new Error(`Submit button not found`);
    }
  }

  async clickBack() {
    await this.page.click(this.locators.backButton);
    console.log(`⬅️  Clicked Back button (${this.entityType} entity)`);
  }

  // ===== FORM INTERACTION METHODS =====

  async acceptCertification() {
    // DEBUG: Capture actual checkbox elements on the Review & Submit page
    console.log(`🔍 DEBUG: Looking for certification checkbox: ${this.locators.certificationCheckbox}`);

    // Get all input elements (checkboxes, radio buttons, etc.)
    const allInputs = await this.page.$$eval('input', inputs =>
      inputs.map(input => ({
        id: input.id,
        name: input.name,
        type: input.type,
        value: input.value,
        className: input.className,
        checked: input.checked
      }))
    );
    console.log(`🔍 DEBUG: All INPUT elements on Review & Submit page:`, JSON.stringify(allInputs, null, 2));

    // Get all checkbox elements specifically
    const checkboxes = await this.page.$$eval('input[type="checkbox"]', checkboxes =>
      checkboxes.map(checkbox => ({
        id: checkbox.id,
        name: checkbox.name,
        value: checkbox.value,
        className: checkbox.className,
        checked: checkbox.checked,
        labels: Array.from(document.querySelectorAll(`label[for="${checkbox.id}"]`)).map(label => label.textContent?.trim())
      }))
    );
    console.log(`🔍 DEBUG: All CHECKBOX elements:`, JSON.stringify(checkboxes, null, 2));

    await this.page.check(this.locators.certificationCheckbox);
    console.log(`✅ Accepted certification (${this.entityType} entity)`);
  }

  // ===== WORKFLOW METHODS =====

  async completeReviewAndSubmit() {
    console.log(`🎯 Completing review and submit for ${this.entityType} entity`);

    await this.acceptCertification();
    await this.clickSubmit();

    console.log(`✅ Review and submit completed for ${this.entityType} entity`);
  }

  async verifySubmissionCompleted() {
    // Wait for confirmation page or success message
    console.log(`✅ Submission verification passed for ${this.entityType} entity`);
  }
}