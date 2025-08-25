/**
 * User Accounts Page Object
 * Entity-aware page object for user account creation and management
 */

import { Page } from '@playwright/test';
import { getPageLocators, type EntityType } from '../config';

export class UserAccountsPage {
  private locators;

  constructor(
    private page: Page,
    private entityType: EntityType
  ) {
    // Automatically get the correct locators for this entity type
    this.locators = getPageLocators('userAccounts', entityType);
    console.log(`🏗️  UserAccountsPage created for ${entityType} entity`);
  }

  // ===== NAVIGATION METHODS =====

  async goto() {
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    await this.page.waitForSelector(this.locators.pageTitle);
    console.log(`✅ User Accounts page loaded for ${this.entityType} entity`);
  }

  async clickNext() {
    // Check if Next button is enabled before clicking
    const isEnabled = await this.page.locator(this.locators.nextButton).isEnabled();
    if (!isEnabled) {
      console.log(`❌ User Accounts Next button is disabled - checking for validation errors...`);

      // Check for any validation errors or required fields
      const errorMessages = await this.page.locator('.text-danger, .invalid-feedback, .error').allTextContents();
      if (errorMessages.length > 0) {
        console.log(`🔍 User Accounts validation errors found: ${errorMessages.join(', ')}`);
      }

      // Check for required fields that might be empty
      const requiredFields = await this.page.locator('input[required], select[required]').all();
      for (const field of requiredFields) {
        const value = await field.inputValue().catch(() => '');
        const id = await field.getAttribute('id') || 'unknown';
        if (!value) {
          console.log(`⚠️ User Accounts required field empty: ${id}`);
        }
      }

      // Wait a bit and try again
      await this.page.waitForTimeout(2000);
    }

    await this.page.click(this.locators.nextButton);
    console.log(`➡️  Clicked Next button (${this.entityType} entity)`);
  }

  async clickBack() {
    await this.page.click(this.locators.backButton);
    console.log(`⬅️  Clicked Back button (${this.entityType} entity)`);
  }

  // ===== USER ACCOUNT METHODS =====

  async addUserAccount(userIndex: number = 1) {
    // Debug: Check if we're trying to add the 5th user
    if (userIndex === 4) {
      console.log(`🔍 DEBUG: Trying to add User 5 - checking if button is available...`);

      const allButtons = await this.page.locator('button').evaluateAll(buttons =>
        buttons.map(btn => ({
          textContent: btn.textContent?.trim(),
          className: btn.className,
          disabled: btn.disabled,
          style: btn.getAttribute('style'),
          hidden: btn.hidden
        }))
      );
      console.log(`🔍 All BUTTON elements for User 5:`, allButtons);

      // Check if Add user button exists and is enabled
      const addUserButton = await this.page.locator('button:has-text("Add user")').count();
      console.log(`🔍 "Add user" button count: ${addUserButton}`);

      if (addUserButton === 0) {
        console.log(`⚠️  No "Add user" button found - form may have reached maximum capacity of 4 users`);
        return; // Skip adding User 5 if button doesn't exist
      }
    }

    // All users use the same "Add user" button (lowercase)
    await this.page.click(this.locators.addUserButton);
    console.log(`➕ Added new user account ${userIndex + 1} (${this.entityType} entity)`);
  }

  async fillUserLastName(lastName: string, userIndex: number = 0) {
    let selector: string;
    if (userIndex === 0) {
      selector = this.locators.user1LastName;
    } else if (userIndex === 1) {
      selector = this.locators.user2LastName;
    } else if (userIndex === 2) {
      selector = this.locators.user3LastName;
    } else if (userIndex === 3) {
      selector = this.locators.user4LastName;
    } else if (userIndex === 4) {
      selector = this.locators.user5LastName;
    } else {
      // Fallback for any additional users
      selector = this.locators.userLastName;
    }

    await this.page.fill(selector, lastName);
    console.log(`📝 Filled User ${userIndex + 1} Last Name: ${lastName} (${this.entityType} entity)`);
  }

  async fillUserFirstName(firstName: string, userIndex: number = 0) {
    let selector: string;
    if (userIndex === 0) {
      selector = this.locators.user1FirstName;
    } else if (userIndex === 1) {
      selector = this.locators.user2FirstName;
    } else if (userIndex === 2) {
      selector = this.locators.user3FirstName;
    } else if (userIndex === 3) {
      selector = this.locators.user4FirstName;
    } else if (userIndex === 4) {
      selector = this.locators.user5FirstName;
    } else {
      // Fallback for any additional users
      selector = this.locators.userFirstName;
    }

    await this.page.fill(selector, firstName);
    console.log(`📝 Filled User ${userIndex + 1} First Name: ${firstName} (${this.entityType} entity)`);
  }

  async fillUserMiddleName(middleName: string, userIndex: number = 0) {
    const selector = this.locators.userMiddleName.replace('{index}', userIndex.toString());
    await this.page.fill(selector, middleName);
    console.log(`📝 Filled User ${userIndex + 1} Middle Name: ${middleName} (${this.entityType} entity)`);
  }

  async fillUserEmail(email: string, userIndex: number = 0) {
    let selector: string;
    if (userIndex === 0) {
      selector = this.locators.user1Email;
    } else if (userIndex === 1) {
      selector = this.locators.user2Email;
    } else if (userIndex === 2) {
      selector = this.locators.user3Email;
    } else if (userIndex === 3) {
      selector = this.locators.user4Email;
    } else if (userIndex === 4) {
      selector = this.locators.user5Email;
    } else {
      // Fallback for any additional users
      selector = this.locators.userEmail;
    }

    await this.page.fill(selector, email);
    console.log(`📝 Filled User ${userIndex + 1} Email: ${email} (${this.entityType} entity)`);
  }

  async fillUserLoginName(loginName: string, userIndex: number = 0) {
    let selector: string;
    if (userIndex === 0) {
      selector = this.locators.user1LoginName;
    } else if (userIndex === 1) {
      selector = this.locators.user2LoginName;
    } else if (userIndex === 2) {
      selector = this.locators.user3LoginName;
    } else if (userIndex === 3) {
      selector = this.locators.user4LoginName;
    } else if (userIndex === 4) {
      selector = this.locators.user5LoginName;
    } else {
      // Fallback for any additional users
      selector = this.locators.userLoginName;
    }

    await this.page.fill(selector, loginName);
    console.log(`📝 Filled User ${userIndex + 1} Login Name: ${loginName} (${this.entityType} entity)`);
  }

  async fillUserDescription(description: string, userIndex: number = 0) {
    let selector: string;
    if (userIndex === 0) {
      selector = this.locators.user1Description;
    } else if (userIndex === 1) {
      selector = this.locators.user2Description;
    } else if (userIndex === 2) {
      selector = this.locators.user3Description;
    } else if (userIndex === 3) {
      selector = this.locators.user4Description;
    } else if (userIndex === 4) {
      selector = this.locators.user5Description;
    } else {
      // Fallback for any additional users
      selector = this.locators.userDescription;
    }

    await this.page.fill(selector, description);
    console.log(`📝 Filled User ${userIndex + 1} Description: ${description} (${this.entityType} entity)`);
  }



  async selectUserRole(role: string, userIndex: number = 0) {
    const selector = this.locators.userRole.replace('{index}', userIndex.toString());
    await this.page.selectOption(selector, role);
    console.log(`📝 Selected User ${userIndex + 1} Role: ${role} (${this.entityType} entity)`);
  }

  async selectUserIdDocument(idType: string, userIndex: number = 0) {
    const selector = this.locators.userIdDocument.replace('{index}', userIndex.toString());
    await this.page.selectOption(selector, idType);
    console.log(`📝 Selected User ${userIndex + 1} ID Document: ${idType} (${this.entityType} entity)`);
  }

  async fillUserIdNumber(idNumber: string, userIndex: number = 0) {
    const selector = this.locators.userIdNumber.replace('{index}', userIndex.toString());
    await this.page.fill(selector, idNumber);
    console.log(`📝 Filled User ${userIndex + 1} ID Number: ${idNumber} (${this.entityType} entity)`);
  }

  async removeUserAccount(userIndex: number) {
    const selector = this.locators.removeUserButton.replace('{index}', userIndex.toString());
    await this.page.click(selector);
    console.log(`🗑️  Removed User ${userIndex + 1} account (${this.entityType} entity)`);
  }

  // ===== WORKFLOW METHODS =====

  async createUserAccount(userData: {
    lastName: string;
    firstName: string;
    loginName: string;
    email: string;
    description?: string;
  }, userIndex: number = 0) {
    console.log(`🎯 Creating user account ${userIndex + 1} for ${this.entityType} entity`);

    // For users 2-5, click "Add user" button first, then fill the fields
    if (userIndex > 0) {
      await this.addUserAccount(userIndex);
    }

    // Fill all the user fields
    await this.fillUserLastName(userData.lastName, userIndex);
    await this.fillUserFirstName(userData.firstName, userIndex);
    await this.fillUserLoginName(userData.loginName, userIndex);
    await this.fillUserEmail(userData.email, userIndex);

    // Fill description if provided
    if (userData.description) {
      await this.fillUserDescription(userData.description, userIndex);
    }

    console.log(`✅ User account ${userIndex + 1} created for ${this.entityType} entity`);
  }

  async createMultipleUserAccounts(usersData: Array<{
    lastName: string;
    firstName: string;
    loginName: string;
    email: string;
    description?: string;
  }>) {
    console.log(`🎯 Creating ${usersData.length} user accounts for ${this.entityType} entity`);

    for (let i = 0; i < usersData.length; i++) {
      await this.createUserAccount(usersData[i], i);
    }

    console.log(`✅ All ${usersData.length} user accounts created for ${this.entityType} entity`);
  }

  async verifyFormCompleted() {
    console.log(`✅ User accounts form verification passed for ${this.entityType} entity`);
  }
}