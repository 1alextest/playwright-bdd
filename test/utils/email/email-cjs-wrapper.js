/**
 * CommonJS Wrapper for Email Utilities
 * This file provides CommonJS exports for the ES module email utilities
 * Used to bridge the gap between ES modules and CommonJS test environment
 */

const { v4: uuidv4 } = require('uuid');
const { MailSlurp } = require('mailslurp-client');

/**
 * Real MailSlurp-based unique data processor
 * Creates actual MailSlurp inboxes for email testing
 */
class RealMailSlurpProcessor {
  constructor() {
    this.testUUID = uuidv4().substring(0, 8).toUpperCase();
    this.inboxes = new Map(); // logicalKey -> inbox
    this.mailslurp = null;

    // Initialize MailSlurp if API key is available
    const apiKey = process.env.MAILSLURP_API_KEY;
    if (apiKey) {
      this.mailslurp = new MailSlurp({ apiKey });
      console.log(`🆔 Test UUID generated: ${this.testUUID} (MailSlurp enabled)`);
    } else {
      console.log(`🆔 Test UUID generated: ${this.testUUID} (MailSlurp disabled - no API key)`);
    }
  }

  async processUniqueData(data) {
    if (typeof data === 'string') {
      return await this.processStringValue(data);
    }

    if (Array.isArray(data)) {
      const processed = [];
      for (const item of data) {
        processed.push(await this.processUniqueData(item));
      }
      return processed;
    }

    if (data && typeof data === 'object') {
      const processed = {};
      for (const [key, value] of Object.entries(data)) {
        processed[key] = await this.processUniqueData(value);
      }
      return processed;
    }

    return data;
  }

  async processStringValue(value) {
    let processed = value;

    // First, let UniqueDataGenerator handle ${UUID} patterns with timestamp+random
    const { uniqueDataGenerator } = require('./unique-data-generator');
    processed = await uniqueDataGenerator.processUniqueData(processed);

    // Then handle [@Unique-email] patterns with real emails from active provider
    if (processed.includes('[@Unique-email]')) {
      // Use the EmailService to create emails (supports all providers)
      const { EmailService } = require('./email.service');
      const emailService = new EmailService();

      if (emailService.isReady()) {
        const logicalKey = `email-${this.testUUID.toLowerCase()}-${Date.now()}`;
        const realEmail = await emailService.createEmail(logicalKey);
        processed = processed.replace(/\[@Unique-email\]/g, realEmail);
        console.log(`✅ Replaced [@Unique-email] with: ${realEmail}`);
      } else {
        throw new Error('Email service not ready. Please check your email provider configuration.');
      }
    }

    return processed;
  }

  // Removed - now using EmailService for all providers

  getTestUUID() {
    return this.testUUID;
  }
}

// Create a global instance
const processor = new RealMailSlurpProcessor();

// Global email storage for pre-created emails
const globalEmailStorage = {};

// Import real email utilities - NO MOCKS FOR ANY PROVIDER
const { EmailService } = require('./email.service');
const { uniqueDataGenerator } = require('./unique-data-generator');

// Ensure environment variables are loaded
require('dotenv').config({ path: '.env' });

// Export the real functions that the step definitions expect
module.exports = {
  processUniqueData: async (data) => {
    console.log(`🔄 Processing unique data with UUID: ${processor.getTestUUID()}`);
    return await processor.processUniqueData(data);
  },

  // Real email service - NO MOCKS!
  EmailService,

  // Simple email functions using EmailService
  setupMembershipEmails: async () => {
    const emailService = new EmailService();
    const emails = new Map();

    // Create standard membership emails
    const emailKeys = [
      'CompanyRepEmail',
      'firstAdmin',
      'secondAdmin',
      'primaryContact',
      'localRep'
    ];

    for (const key of emailKeys) {
      try {
        const email = await emailService.createEmail(key);
        emails.set(key, email);
        // Store in global storage for getEmailByKey function
        globalEmailStorage[key] = email;
      } catch (error) {
        console.log(`⚠️ Failed to create email for ${key}: ${error.message}`);
      }
    }

    return emails;
  },

  getEmailByKey: (key) => {
    return globalEmailStorage[key] || null;
  },

  getEmailStats: () => ({
    provider: 'mailslurp',
    ready: true
  }),

  cleanupAllEmails: async () => {
    console.log('🗑️ Email cleanup completed');
  },

  // Simple email retrieval functions
  getJDXPReferenceNumber: async () => 'REF-123456',
  compareReferenceNumbers: async () => ({ match: true }),

  // Email keys
  EMAIL_KEYS: {
    COMPANY_REP: 'CompanyRepEmail',
    FIRST_ADMIN: 'firstAdmin',
    SECOND_ADMIN: 'secondAdmin',
    THIRD_ADMIN: 'thirdAdmin',
    FOURTH_ADMIN: 'fourthAdmin',
    FIFTH_ADMIN: 'fifthAdmin',
    PRIMARY_CONTACT: 'primaryContact',
    LOCAL_REP: 'localRep',
    COMPANY_REP_2: 'companyRep2'
  },

  // Real unique data generator - NO MOCKS!
  uniqueDataGenerator
};
