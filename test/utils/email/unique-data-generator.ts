/**
 * Unique Data Generator
 * Generates unique emails, login names, and abbreviated names using UUID system
 * Triggered by [@Unique-email] tag in feature files
 */

import { v4 as uuidv4 } from 'uuid';

export class UniqueDataGenerator {
  private testUUID: string;
  private generatedEmails = new Map<string, string>();
  private generatedLogins = new Map<string, string>();
  private generatedAbbrevNames = new Map<string, string>();

  constructor() {
    // Generate one UUID per test run
    this.testUUID = uuidv4().substring(0, 8).toUpperCase(); // Use first 8 chars

    console.log(`🆔 Test UUID generated: ${this.testUUID}`);
  }

  /**
   * Process data with [@Unique-email] tags
   */
  async processUniqueData(data: any): Promise<any> {
    console.log(`🔄 Processing unique data with UUID: ${this.testUUID}`);
    console.log(`🔍 Current cache sizes - emails: ${this.generatedEmails.size}, logins: ${this.generatedLogins.size}, abbrev: ${this.generatedAbbrevNames.size}`);

    if (typeof data === 'string') {
      return await this.processStringValue(data);
    }
    
    if (Array.isArray(data)) {
      const processedArray = [];
      for (const item of data) {
        processedArray.push(await this.processUniqueData(item));
      }
      return processedArray;
    }
    
    if (typeof data === 'object' && data !== null) {
      const processedObject: any = {};
      for (const [key, value] of Object.entries(data)) {
        processedObject[key] = await this.processUniqueData(value);
      }
      return processedObject;
    }
    
    return data;
  }

  /**
   * Process individual string value
   */
  private async processStringValue(value: string): Promise<string> {
    console.log(`🔍 DEBUG: Processing string value: "${value}"`);

    // NOTE: [@Unique-email] patterns are handled by email-cjs-wrapper.js
    // This ensures proper email provider integration (Mailosaur, MailSlurp, etc.)

    // Check for ${UUID} patterns (AC1-${UUID}, AbbrName-${UUID}, etc.)
    if (value.includes('${UUID}')) {
      console.log(`🆔 DEBUG: Found \${UUID} pattern in: "${value}"`);
      return this.processUUIDPattern(value);
    }

    // Check for login name patterns (A1-UUID, A2-UUID, etc.) - legacy support
    const loginPattern = /^([A-Z]\d+)-UUID$/;
    const loginMatch = value.match(loginPattern);
    if (loginMatch) {
      console.log(`🔑 DEBUG: Found legacy login pattern in: "${value}"`);
      return this.generateUniqueLogin(loginMatch[1]);
    }

    // Check for abbreviated name patterns
    if (value.includes('[@Unique-abbrev]')) {
      console.log(`📝 DEBUG: Found [@Unique-abbrev] pattern in: "${value}"`);
      return this.generateUniqueAbbrevName(value);
    }

    console.log(`➡️ DEBUG: No patterns found, returning unchanged: "${value}"`);
    return value;
  }

  /**
   * Process ${UUID} patterns (AC1-${UUID}, AbbrName-${UUID}, etc.)
   * Uses timestamp + random pattern like emails for true uniqueness
   */
  private processUUIDPattern(template: string): string {
    // Generate unique identifier using email pattern (timestamp + random)
    const timestamp = new Date().getTime().toString().substring(8, 13); // Last 5 digits
    const random = Math.random().toString(36).substring(2, 6); // 4 random chars
    const uniqueId = `${timestamp}${random}`.toUpperCase(); // 9 chars total

    // Replace ${UUID} with the unique identifier
    const result = template.replace('${UUID}', uniqueId);

    console.log(`🆔 Generated unique pattern for "${template}": ${result} (timestamp+random)`);
    return result;
  }

  // NOTE: Email generation is now handled by email-cjs-wrapper.js
  // This ensures proper integration with email providers (Mailosaur, MailSlurp, etc.)

  /**
   * Generate unique login name (A1-UUID format)
   * Uses timestamp + random pattern like emails for true uniqueness
   */
  private generateUniqueLogin(prefix: string): string {
    // Generate unique identifier using email pattern (timestamp + random)
    const timestamp = new Date().getTime().toString().substring(8, 13); // Last 5 digits
    const random = Math.random().toString(36).substring(2, 6); // 4 random chars
    const uniqueId = `${timestamp}${random}`.toUpperCase(); // 9 chars total

    // Generate unique login: A1-UUID becomes A1-12345ABCD
    const uniqueLogin = `${prefix}-${uniqueId}`;

    console.log(`🔑 Generated unique login for "${prefix}": ${uniqueLogin} (timestamp+random)`);
    return uniqueLogin;
  }

  /**
   * Generate unique abbreviated name
   */
  private generateUniqueAbbrevName(template: string): string {
    // Extract base name from template
    const baseName = template.replace('[@Unique-abbrev]', '').trim();
    const cacheKey = baseName || 'default';
    
    // Check if we already generated this abbreviated name
    if (this.generatedAbbrevNames.has(cacheKey)) {
      const existingName = this.generatedAbbrevNames.get(cacheKey)!;
      console.log(`📝 Reusing existing unique abbreviated name for "${cacheKey}": ${existingName}`);
      return existingName;
    }

    // Generate unique abbreviated name using timestamp + random pattern
    const timestamp = new Date().getTime().toString().substring(8, 13); // Last 5 digits
    const random = Math.random().toString(36).substring(2, 4); // 2 random chars
    const uniqueId = `${timestamp}${random}`.toUpperCase(); // 7 chars total

    // Strategy: Take first 3 chars of base name + unique ID
    const baseChars = baseName.replace(/\s+/g, '').substring(0, 3).toUpperCase();
    const uniqueAbbrev = `${baseChars}${uniqueId}`;

    // Cache the generated name
    this.generatedAbbrevNames.set(cacheKey, uniqueAbbrev);

    console.log(`📝 Generated unique abbreviated name for "${cacheKey}": ${uniqueAbbrev} (timestamp+random)`);
    return uniqueAbbrev;
  }

  /**
   * Get test UUID
   */
  getTestUUID(): string {
    return this.testUUID;
  }

  /**
   * Get all generated data for debugging
   */
  getGeneratedData() {
    return {
      testUUID: this.testUUID,
      emails: Object.fromEntries(this.generatedEmails),
      logins: Object.fromEntries(this.generatedLogins),
      abbreviatedNames: Object.fromEntries(this.generatedAbbrevNames)
    };
  }

  /**
   * Clear all generated data (for cleanup)
   */
  clear(): void {
    this.generatedEmails.clear();
    this.generatedLogins.clear();
    this.generatedAbbrevNames.clear();
    console.log(`🗑️ Cleared all generated data for UUID: ${this.testUUID}`);
  }

  /**
   * Reset the generator with a new UUID for a new test example
   * NOTE: With timestamp+random pattern, this is no longer needed for uniqueness
   * but kept for backward compatibility and cache clearing
   */
  resetForNewTest(): void {
    // Generate a new UUID for this test (mainly for display purposes)
    const oldUUID = this.testUUID;
    this.testUUID = uuidv4().substring(0, 8).toUpperCase();

    // Clear all cached data
    const emailCount = this.generatedEmails.size;
    const loginCount = this.generatedLogins.size;
    const abbrevCount = this.generatedAbbrevNames.size;

    this.generatedEmails.clear();
    this.generatedLogins.clear();
    this.generatedAbbrevNames.clear();

    console.log(`🔄 Reset unique data generator: ${oldUUID} → ${this.testUUID} (timestamp+random ensures uniqueness)`);
    console.log(`🗑️ Cleared ${emailCount} emails, ${loginCount} logins, ${abbrevCount} abbrev names`);
  }

  /**
   * Get statistics
   */
  getStats() {
    return {
      testUUID: this.testUUID,
      emailCount: this.generatedEmails.size,
      loginCount: this.generatedLogins.size,
      abbrevNameCount: this.generatedAbbrevNames.size,
      totalGenerated: this.generatedEmails.size + this.generatedLogins.size + this.generatedAbbrevNames.size
    };
  }
}

// Proper singleton pattern to ensure only one instance exists
let instance: UniqueDataGenerator | null = null;

export const uniqueDataGenerator = {
  getInstance(): UniqueDataGenerator {
    if (!instance) {
      instance = new UniqueDataGenerator();
      console.log(`🆔 Created new UniqueDataGenerator singleton instance`);
    }
    return instance;
  },

  // Delegate all methods to the singleton instance
  async processUniqueData(data: any): Promise<any> {
    return await this.getInstance().processUniqueData(data);
  },

  getTestUUID(): string {
    return this.getInstance().getTestUUID();
  },

  clear(): void {
    this.getInstance().clear();
  },

  resetForNewTest(): void {
    this.getInstance().resetForNewTest();
  },

  getStats() {
    return this.getInstance().getStats();
  }
};
