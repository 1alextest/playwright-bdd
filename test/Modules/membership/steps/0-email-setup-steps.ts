/**
 * Email Setup Step Definitions
 * Initializes email system before tests and cleans up after
 */

import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/membership.fixtures';

// Lazy import email utilities to avoid initialization during BDD generation
let EmailService: any;
let setupMembershipEmails: any;
let getEmailStats: any;
let cleanupAllEmails: any;
let uniqueDataGenerator: any;

async function loadEmailUtils() {
  if (!EmailService) {
    // Use CommonJS wrapper for email utilities
    const emailUtils = require('../../../utils/email/email-cjs-wrapper');
    EmailService = emailUtils.EmailService;
    setupMembershipEmails = emailUtils.setupMembershipEmails;
    getEmailStats = emailUtils.getEmailStats;
    cleanupAllEmails = emailUtils.cleanupAllEmails;
    uniqueDataGenerator = emailUtils.uniqueDataGenerator;
    console.log(`✅ Email utilities loaded successfully for email setup`);
  }
}

const { Before, After } = createBdd(test);

// Global email service instance
let emailService: EmailService;

/**
 * Setup email system before each scenario
 */
Before({ tags: '@registration' }, async () => {
  console.log('📧 Setting up email system for membership test...');

  try {
    // Load email utilities
    await loadEmailUtils();

    // Initialize email service
    emailService = new EmailService();
    
    if (!emailService.isReady()) {
      console.log('⚠️ Email service not ready - tests will use fallback values');
      return;
    }
    
    console.log(`✅ Email service initialized with provider: ${emailService.getProviderName()}`);

    // Reset unique data generator for this test example to ensure uniqueness
    uniqueDataGenerator.resetForNewTest();

    // Log unique data generator info
    const uniqueStats = uniqueDataGenerator.getStats();
    console.log(`🆔 Unique data generator ready with UUID: ${uniqueStats.testUUID}`);

    // Pre-create standard membership emails
    const emails = await setupMembershipEmails();
    console.log(`✅ Pre-created ${emails.size} membership emails:`);

    for (const [key, email] of emails.entries()) {
      console.log(`   ${key}: ${email}`);
    }

    // Log email statistics
    const stats = getEmailStats();
    console.log(`📊 Email system ready:`, stats);
    
  } catch (error) {
    console.error('❌ Email setup failed:', error);
    console.log('⚠️ Tests will continue with fallback email values');
  }
});

/**
 * Cleanup email system after each scenario
 */
After({ tags: '@registration' }, async () => {
  console.log('🗑️ Cleaning up email system after test...');
  
  try {
    if (emailService && emailService.isReady()) {
      // Get final statistics
      const stats = getEmailStats();
      const uniqueStats = uniqueDataGenerator.getStats();
      console.log(`📊 Final email statistics:`, stats);
      console.log(`🆔 Final unique data statistics:`, uniqueStats);

      // Cleanup all emails
      await cleanupAllEmails();

      // Clear unique data generator
      uniqueDataGenerator.clear();

      console.log('✅ Email and unique data cleanup completed');
    }
  } catch (error) {
    console.error('❌ Email cleanup failed:', error);
    // Don't fail the test due to cleanup issues
  }
});

/**
 * Setup for foreign entity tests
 */
Before({ tags: '@foreign' }, async () => {
  console.log('📧 Setting up email system for foreign entity test...');

  try {
    // Load email utilities
    await loadEmailUtils();

    // Initialize email service if not already done
    if (!emailService) {
      emailService = new EmailService();
    }
    
    if (emailService.isReady()) {
      console.log(`✅ Email system ready for foreign entity test`);
    } else {
      console.log('⚠️ Email service not available - using fallback values');
    }
    
  } catch (error) {
    console.error('❌ Email setup failed for foreign entity:', error);
  }
});

/**
 * Setup for local entity tests
 */
Before({ tags: '@local' }, async () => {
  console.log('📧 Setting up email system for local entity test...');

  try {
    // Load email utilities
    await loadEmailUtils();

    // Initialize email service if not already done
    if (!emailService) {
      emailService = new EmailService();
    }
    
    if (emailService.isReady()) {
      console.log(`✅ Email system ready for local entity test`);
    } else {
      console.log('⚠️ Email service not available - using fallback values');
    }
    
  } catch (error) {
    console.error('❌ Email setup failed for local entity:', error);
  }
});

/**
 * Global setup for all membership tests
 */
Before(async () => {
  // Ensure email service is available globally
  if (!emailService) {
    try {
      // Load email utilities
      await loadEmailUtils();

      emailService = new EmailService();
      console.log(`📧 Global email service initialized: ${emailService.getProviderName()}`);
    } catch (error) {
      console.log('⚠️ Email service initialization failed - tests will use fallbacks');
    }
  }
});

/**
 * Export email service for use in other step definitions
 */
export { emailService };
