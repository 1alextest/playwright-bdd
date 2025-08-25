/**
 * Email Service
 * Consolidated email service with all functionality from EmailHelper and InboxManager
 * Single source of truth for email operations across all modules
 * Automatically selects the appropriate provider based on configuration
 */

import { EmailProvider, EmailContent, EmailLengthConstraints, EmailGenerationOptions } from './email.types';
import { getEmailConfig, DEFAULT_EMAIL_CONSTRAINTS } from './email.config';
import { MailslurpProvider } from './providers/mailslurp.provider';
import { MailhogProvider } from './providers/mailhog.provider';
import { MailosaurProvider } from './providers/mailosaur.provider';
import { uniqueDataGenerator } from './unique-data-generator';

export class EmailService implements EmailProvider {
  private provider: EmailProvider;
  private config = getEmailConfig();
  private emailCache = new Map<string, string>(); // logicalKey -> email
  private testTimestamp: string;

  constructor() {
    this.provider = this.createProvider();
    this.testTimestamp = Date.now().toString();
    console.log(`📧 EmailService initialized with ${this.config.provider} provider (timestamp: ${this.testTimestamp})`);
  }

  private createProvider(): EmailProvider {
    console.log(`🔧 Creating email provider: ${this.config.provider}`);

    switch (this.config.provider) {
      case 'mailslurp':
        if (!process.env.MAILSLURP_API_KEY) {
          throw new Error('MailSlurp API key is required but not provided. Please set MAILSLURP_API_KEY environment variable.');
        }
        console.log(`📧 Initializing MailSlurp provider...`);
        return new MailslurpProvider(process.env.MAILSLURP_API_KEY);

      case 'mailosaur':
        if (!process.env.MAILOSAUR_API_KEY) {
          throw new Error('Mailosaur API key is required but not provided. Please set MAILOSAUR_API_KEY environment variable.');
        }
        if (!this.config.serverId) {
          throw new Error('Mailosaur server ID is required but not provided. Please set MAILOSAUR_SERVER_ID environment variable.');
        }
        console.log(`📧 Initializing Mailosaur provider with server: ${this.config.serverId}...`);
        return new MailosaurProvider(
          process.env.MAILOSAUR_API_KEY,
          this.config.serverId,
          this.config.serverDomain || 'mailosaur.net'
        );

      case 'mailhog':
        if (!this.config.baseUrl) {
          throw new Error('MailHog URL is required but not provided. Please set MAILHOG_URL environment variable.');
        }
        console.log(`📧 Initializing MailHog provider at: ${this.config.baseUrl}...`);
        return new MailhogProvider(this.config.baseUrl);

      default:
        throw new Error(`Unknown email provider: ${this.config.provider}. Supported providers: mailslurp, mailosaur, mailhog`);
    }
  }

  async createEmail(baseName: string, options?: EmailGenerationOptions): Promise<string> {
    try {
      const email = await this.provider.createEmail(baseName, options);
      console.log(`✅ Email created: ${email}${options?.enforceConstraints ? ` (constrained: ${email.length}/${options.maxLength || DEFAULT_EMAIL_CONSTRAINTS.maxEmailLength})` : ''}`);
      return email;
    } catch (error) {
      console.error(`❌ Failed to create email for ${baseName}:`, error);

      // Automatic fallback: If MailSlurp quota exceeded, try Mailosaur
      if (this.config.provider === 'mailslurp' && this.isQuotaExceededError(error)) {
        console.log(`🔄 MailSlurp quota exceeded, automatically falling back to Mailosaur...`);
        return await this.fallbackToMailosaur(baseName, error, options);
      }

      throw error;
    }
  }

  private isQuotaExceededError(error: any): boolean {
    // Check for HTTP 426 (Upgrade Required) or quota-related errors
    if (error && typeof error === 'object') {
      const errorMessage = error.message || '';
      const errorString = error.toString() || '';

      return errorMessage.includes('quota exceeded') ||
             errorMessage.includes('rate limited') ||
             errorMessage.includes('HTTP 426') ||
             errorString.includes('426') ||
             (error.status && error.status === 426);
    }
    return false;
  }

  private async fallbackToMailosaur(baseName: string, originalError: any, options?: EmailGenerationOptions): Promise<string> {
    try {
      console.log(`📧 Creating fallback Mailosaur provider...`);

      // Import and create Mailosaur provider
      const mailosaurModule = await import('./providers/mailosaur.provider');
      const MailosaurProvider = mailosaurModule.MailosaurProvider;

      const mailosaurProvider = new MailosaurProvider(
        process.env.MAILOSAUR_API_KEY || '',
        process.env.MAILOSAUR_SERVER_ID || '',
        process.env.MAILOSAUR_SERVER_DOMAIN || 'mailosaur.net'
      );

      const email = await mailosaurProvider.createEmail(baseName, options);
      console.log(`✅ Fallback email created with Mailosaur: ${email}`);

      // Update current provider to Mailosaur for subsequent calls
      this.provider = mailosaurProvider;
      this.config.provider = 'mailosaur';
      console.log(`🔄 Switched to Mailosaur provider for remaining test operations`);

      return email;
    } catch (fallbackError) {
      console.error(`❌ Fallback to Mailosaur also failed:`, fallbackError);
      throw new Error(`Both MailSlurp and Mailosaur failed. MailSlurp: ${originalError}. Mailosaur: ${fallbackError}`);
    }
  }

  async waitForEmail(email: string, timeout?: number): Promise<EmailContent> {
    const actualTimeout = timeout || this.config.timeout;
    
    try {
      const emailContent = await this.provider.waitForEmail(email, actualTimeout);
      console.log(`✅ Email received: ${email}`);
      return emailContent;
    } catch (error) {
      console.error(`❌ Failed to receive email ${email}:`, error);
      throw error;
    }
  }

  async extractConfirmationCode(email: string): Promise<string> {
    try {
      const code = await this.provider.extractConfirmationCode(email);
      console.log(`✅ Confirmation code extracted: ${code}`);
      return code;
    } catch (error) {
      console.error(`❌ Failed to extract confirmation code from ${email}:`, error);
      throw error;
    }
  }

  async cleanup(email: string): Promise<void> {
    if (!this.config.cleanup) {
      console.log(`⏭️ Cleanup disabled, skipping: ${email}`);
      return;
    }

    try {
      await this.provider.cleanup(email);
      console.log(`✅ Email cleaned up: ${email}`);
    } catch (error) {
      console.error(`❌ Failed to cleanup email ${email}:`, error);
      // Don't throw - cleanup failures shouldn't break tests
    }
  }

  async cleanupAll(): Promise<void> {
    if (!this.config.cleanup) {
      console.log(`⏭️ Cleanup disabled, skipping all cleanup`);
      return;
    }

    try {
      await this.provider.cleanupAll();
      console.log(`✅ All emails cleaned up`);
    } catch (error) {
      console.error(`❌ Failed to cleanup all emails:`, error);
      // Don't throw - cleanup failures shouldn't break tests
    }
  }

  // Utility methods for common operations
  async createMultipleEmails(baseNames: string[]): Promise<string[]> {
    console.log(`📧 Creating ${baseNames.length} emails...`);
    
    const emails: string[] = [];
    for (const baseName of baseNames) {
      const email = await this.createEmail(baseName);
      emails.push(email);
    }
    
    console.log(`✅ Created ${emails.length} emails`);
    return emails;
  }

  async waitForEmailWithRetries(email: string, maxRetries?: number): Promise<EmailContent> {
    const retries = maxRetries || this.config.retries;
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        console.log(`📧 Attempt ${attempt}/${retries} to receive email: ${email}`);
        return await this.waitForEmail(email);
      } catch (error) {
        lastError = error as Error;
        console.log(`⚠️ Attempt ${attempt} failed: ${error}`);
        
        if (attempt < retries) {
          const delay = 1000 * attempt; // Exponential backoff
          console.log(`⏳ Waiting ${delay}ms before retry...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }

    throw new Error(`Failed to receive email after ${retries} attempts: ${lastError?.message}`);
  }

  /**
   * Generate email with prefix (works with all providers)
   */
  async generateEmailWithPrefix(prefix: string): Promise<string> {
    try {
      console.log(`📧 Generating email with prefix: ${prefix}`);

      // Check if provider has this method
      if (typeof (this.provider as any).generateEmailAddressWithPrefix === 'function') {
        return await (this.provider as any).generateEmailAddressWithPrefix(prefix);
      }

      // Fallback: use createEmail with prefix
      return await this.createEmail(prefix);
    } catch (error) {
      console.error(`❌ Failed to generate email with prefix ${prefix}:`, error);
      throw error;
    }
  }

  /**
   * Get JDXP reference number (works with all providers)
   */
  async getJDXPReferenceNumber(emailOrKey: string, timeoutMs?: number): Promise<string> {
    try {
      console.log(`📧 Getting JDXP reference number for: ${emailOrKey}`);

      // Check if provider has this method
      if (typeof (this.provider as any).getJDXPReferenceNumber === 'function') {
        return await (this.provider as any).getJDXPReferenceNumber(emailOrKey, timeoutMs);
      }

      // Fallback: use extractConfirmationCode
      return await this.extractConfirmationCode(emailOrKey);
    } catch (error) {
      console.error(`❌ Failed to get JDXP reference number for ${emailOrKey}:`, error);
      throw error;
    }
  }

  /**
   * Get welcome email password (works with all providers)
   */
  async getWelcomeEmailPassword(emailOrKey: string, timeoutMs?: number): Promise<string> {
    try {
      console.log(`📧 Getting welcome email password for: ${emailOrKey}`);

      // Check if provider has this method
      if (typeof (this.provider as any).getWelcomeEmailPassword === 'function') {
        return await (this.provider as any).getWelcomeEmailPassword(emailOrKey, timeoutMs);
      }

      // Fallback: wait for email and extract password manually
      const email = await this.waitForEmail(emailOrKey, timeoutMs);
      const passwordRegex = /password to access the account is\s+([!-~]{8,})/i;
      const match = email.body?.match(passwordRegex);

      if (match && match[1]) {
        return match[1];
      }

      throw new Error('Password not found in email');
    } catch (error) {
      console.error(`❌ Failed to get welcome email password for ${emailOrKey}:`, error);
      throw error;
    }
  }

  /**
   * Check if inbox exists (works with all providers)
   */
  async checkInboxExists(emailOrKey: string): Promise<boolean> {
    try {
      // Check if provider has this method
      if (typeof (this.provider as any).checkInboxExists === 'function') {
        return await (this.provider as any).checkInboxExists(emailOrKey);
      }

      // Fallback: try to get emails (if it doesn't throw, inbox exists)
      try {
        await this.waitForEmail(emailOrKey, 1000); // Very short timeout
        return true;
      } catch {
        return false;
      }
    } catch (error) {
      console.error(`❌ Failed to check if inbox exists for ${emailOrKey}:`, error);
      return false;
    }
  }

  /**
   * Delete all emails (works with all providers)
   */
  async deleteAllEmails(emailOrKey: string): Promise<void> {
    try {
      // Check if provider has this method
      if (typeof (this.provider as any).deleteAllEmails === 'function') {
        await (this.provider as any).deleteAllEmails(emailOrKey);
      } else {
        // Fallback: use cleanup
        await this.cleanup(emailOrKey);
      }
    } catch (error) {
      console.error(`❌ Failed to delete all emails for ${emailOrKey}:`, error);
      // Don't throw - cleanup failures shouldn't break tests
    }
  }

  // Get configuration info
  getConfig() {
    return {
      ...this.config,
      provider: this.config.provider,
      isReady: this.isReady()
    };
  }

  // Check if service is ready
  isReady(): boolean {
    return this.provider !== null;
  }

  // Get provider name
  getProviderName(): string {
    return this.config.provider;
  }

  // Get provider-specific info
  getProviderInfo() {
    return {
      provider: this.config.provider,
      timeout: this.config.timeout,
      cleanup: this.config.cleanup,
      retries: this.config.retries,
      hasApiKey: !!(this.config.apiKey || process.env.MAILSLURP_API_KEY || process.env.MAILOSAUR_API_KEY),
      serverId: this.config.serverId,
      serverDomain: this.config.serverDomain,
      baseUrl: this.config.baseUrl
    };
  }

  // ============================================================================
  // CONSOLIDATED INBOX MANAGER FUNCTIONALITY
  // ============================================================================

  /**
   * Create inbox with logical key (from InboxManager)
   */
  async createInbox(logicalKey: string): Promise<string> {
    // Check if email already exists for this key
    if (this.emailCache.has(logicalKey)) {
      const existingEmail = this.emailCache.get(logicalKey)!;
      console.log(`📧 Reusing existing email for ${logicalKey}: ${existingEmail}`);
      return existingEmail;
    }

    // Create new email with logical key
    const email = await this.createEmail(`${logicalKey}-${this.testTimestamp}`);
    this.emailCache.set(logicalKey, email);
    console.log(`✅ Created inbox for logical key "${logicalKey}": ${email}`);
    return email;
  }

  /**
   * Get email address by logical key
   */
  getEmailAddress(logicalKey: string): string | null {
    return this.emailCache.get(logicalKey) || null;
  }

  /**
   * Check if inbox exists for logical key
   */
  hasInbox(logicalKey: string): boolean {
    return this.emailCache.has(logicalKey);
  }

  /**
   * Get all logical keys
   */
  getKeys(): string[] {
    return Array.from(this.emailCache.keys());
  }

  /**
   * Get all email mappings
   */
  getAllEmails(): Map<string, string> {
    return new Map(this.emailCache);
  }

  // ============================================================================
  // CONSOLIDATED EMAIL HELPER FUNCTIONALITY
  // ============================================================================

  /**
   * Wait for latest email with subject filter (from EmailHelper)
   */
  async waitForLatestEmail(emailOrKey: string, subjectFilter?: string, timeoutMs: number = 60000): Promise<EmailContent> {
    // Resolve email address from logical key if needed
    const email = this.emailCache.get(emailOrKey) || emailOrKey;

    console.log(`📧 Waiting for email to ${email}${subjectFilter ? ` with subject "${subjectFilter}"` : ''}...`);

    if (subjectFilter) {
      // Use subject filtering if available
      if (typeof (this.provider as any).waitForEmailWithSubject === 'function') {
        return await (this.provider as any).waitForEmailWithSubject(email, subjectFilter, timeoutMs);
      }
    }

    // Fallback to regular wait
    return await this.waitForEmail(email, timeoutMs);
  }

  /**
   * Setup standard membership emails (from step-helpers)
   */
  async setupMembershipEmails(): Promise<Map<string, string>> {
    const standardKeys = [
      'CompanyRepEmail',
      'firstAdmin',
      'secondAdmin',
      'thirdAdmin',
      'fourthAdmin',
      'fifthAdmin'
    ];

    console.log(`📧 Setting up membership emails for keys: ${standardKeys.join(', ')}`);

    const emails = new Map<string, string>();
    for (const key of standardKeys) {
      const email = await this.createInbox(key);
      emails.set(key, email);
    }

    console.log(`✅ Setup ${emails.size} membership emails`);
    return emails;
  }

  /**
   * Process email placeholders (from EmailStepHandler)
   */
  async processEmailPlaceholders(data: any): Promise<any> {
    if (typeof data === 'string') {
      return await this.replacePlaceholder(data);
    }

    if (Array.isArray(data)) {
      const processedArray = [];
      for (const item of data) {
        processedArray.push(await this.processEmailPlaceholders(item));
      }
      return processedArray;
    }

    if (typeof data === 'object' && data !== null) {
      const processedObject: any = {};
      for (const [key, value] of Object.entries(data)) {
        processedObject[key] = await this.processEmailPlaceholders(value);
      }
      return processedObject;
    }

    return data;
  }

  /**
   * Process unique data with [@Unique-email] tags and UUID-based naming
   */
  async processUniqueData(data: any): Promise<any> {
    console.log(`🆔 Processing unique data with UUID system...`);

    // First process unique data ([@Unique-email], login names, abbreviated names)
    const uniqueProcessedData = await uniqueDataGenerator.processUniqueData(data);

    // Then process any remaining email placeholders (<CompanyRepEmail>, etc.)
    const finalData = await this.processEmailPlaceholders(uniqueProcessedData);

    // Finally, convert [@Unique-email] patterns to real provider emails
    const providerProcessedData = await this.convertToProviderEmails(finalData);

    console.log(`✅ Unique data processing completed`);
    return providerProcessedData;
  }

  /**
   * Convert [@Unique-email] patterns to real provider emails (MailSlurp, Mailosaur, etc.)
   */
  private async convertToProviderEmails(data: any): Promise<any> {
    if (typeof data === 'string') {
      // Check if this looks like a generated email pattern
      if (data.includes('@test.local')) {
        // Extract the prefix and generate a real email
        const prefix = data.replace('@test.local', '');
        try {
          const realEmail = await this.generateEmailWithPrefix(prefix);
          console.log(`📧 Converted ${data} → ${realEmail}`);
          return realEmail;
        } catch (error) {
          console.log(`⚠️ Failed to convert ${data}, keeping original`);
          return data;
        }
      }
      return data;
    }

    if (Array.isArray(data)) {
      const convertedArray = [];
      for (const item of data) {
        convertedArray.push(await this.convertToProviderEmails(item));
      }
      return convertedArray;
    }

    if (typeof data === 'object' && data !== null) {
      const convertedObject: any = {};
      for (const [key, value] of Object.entries(data)) {
        convertedObject[key] = await this.convertToProviderEmails(value);
      }
      return convertedObject;
    }

    return data;
  }

  /**
   * Replace individual email placeholder
   */
  private async replacePlaceholder(text: string): Promise<string> {
    // Match patterns like <CompanyRepEmail>, <firstAdmin>, etc.
    const placeholderRegex = /<([A-Za-z][A-Za-z0-9_]*)>/g;

    let result = text;
    let match;

    while ((match = placeholderRegex.exec(text)) !== null) {
      const placeholder = match[0]; // <CompanyRepEmail>
      const key = match[1]; // CompanyRepEmail

      // Get or create email for this key
      let email = this.getEmailAddress(key);
      if (!email) {
        email = await this.createInbox(key);
      }

      result = result.replace(placeholder, email);
      console.log(`📧 Replaced placeholder ${placeholder} with: ${email}`);
    }

    return result;
  }

  /**
   * Compare reference numbers
   */
  async compareReferenceNumbers(displayedRef: string, emailKey: string): Promise<boolean> {
    try {
      const emailRef = await this.getJDXPReferenceNumber(emailKey);
      const match = displayedRef === emailRef;

      console.log(`🔍 Reference number comparison:`);
      console.log(`   Displayed: ${displayedRef}`);
      console.log(`   Email: ${emailRef}`);
      console.log(`   Match: ${match ? '✅' : '❌'}`);

      return match;
    } catch (error) {
      console.error(`❌ Failed to compare reference numbers:`, error);
      return false;
    }
  }

  /**
   * Get statistics for debugging
   */
  getStats() {
    return {
      provider: this.config.provider,
      timestamp: this.testTimestamp,
      emailCount: this.emailCache.size,
      emails: Object.fromEntries(this.emailCache),
      config: this.getConfig()
    };
  }

  /**
   * Validate email length against constraints
   */
  validateEmailLength(email: string, constraints?: EmailLengthConstraints): boolean {
    return this.provider.validateEmailLength(email, constraints);
  }

  /**
   * Generate email with specific length constraints
   */
  async generateConstrainedEmail(baseName: string, constraints: EmailLengthConstraints): Promise<string> {
    return await this.provider.generateConstrainedEmail(baseName, constraints);
  }

  /**
   * Create email with database-compatible length constraints
   */
  async createDatabaseCompatibleEmail(baseName: string): Promise<string> {
    return await this.createEmail(baseName, {
      maxLength: DEFAULT_EMAIL_CONSTRAINTS.maxEmailLength,
      minLength: DEFAULT_EMAIL_CONSTRAINTS.minEmailLength,
      enforceConstraints: true,
      truncationStrategy: DEFAULT_EMAIL_CONSTRAINTS.truncationStrategy,
      preserveUniqueness: true
    });
  }

  /**
   * Create email for testing with custom constraints
   */
  async createTestEmail(baseName: string, maxLength: number = 50): Promise<string> {
    return await this.createEmail(baseName, {
      maxLength,
      minLength: 10,
      enforceConstraints: true,
      truncationStrategy: 'compress',
      preserveUniqueness: true
    });
  }
}
