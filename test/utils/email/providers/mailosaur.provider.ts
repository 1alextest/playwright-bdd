/**
 * Mailosaur Email Provider
 * Implementation based on your proven Mailosaur patterns
 */

import { EmailProvider, EmailContent, DEFAULT_CONFIRMATION_PATTERNS, EmailLengthConstraints, EmailGenerationOptions } from '../email.types';
import { EmailConstraintUtils, DEFAULT_EMAIL_CONSTRAINTS } from '../email.config';

const Mailosaur = require('mailosaur');

export class MailosaurProvider implements EmailProvider {
  private client: any;
  private apiKey: string;
  private serverId: string;
  private serverDomain: string;
  private createdEmails: string[] = [];

  constructor(apiKey: string, serverId: string, serverDomain: string = 'mailosaur.net') {
    this.apiKey = apiKey;
    this.serverId = serverId;
    this.serverDomain = serverDomain;

    // Log the server ID and domain being used (your proven pattern)
    console.log(`🔍 Using Mailosaur server ID: ${this.serverId}`);
    console.log(`🔍 Using Mailosaur domain: ${this.serverDomain}`);
    console.log(`🔍 Email format will be: anything@${this.serverId}.${this.serverDomain}`);

    if (!this.apiKey) {
      throw new Error('MAILOSAUR_API_KEY environment variable is not set');
    }

    if (!this.serverId) {
      throw new Error('MAILOSAUR_SERVER_ID environment variable is not set');
    }

    this.client = new Mailosaur(this.apiKey);
    this.verifyServerConnection();
  }

  /**
   * Verify the connection to the Mailosaur server (your proven pattern)
   */
  private async verifyServerConnection(): Promise<void> {
    try {
      console.log(`🔍 Verifying Mailosaur server connection for server ID: ${this.serverId}`);
      console.log(`🔍 Using API key: ${this.apiKey.substring(0, 5)}...${this.apiKey.substring(this.apiKey.length - 5)}`);
      console.log(`🔍 Email domain will be: @${this.serverId}.${this.serverDomain}`);

      const servers = await this.client.servers.list();
      console.log(`✅ Connected to Mailosaur API successfully. Found ${servers.items.length} servers.`);

      // Check if our server ID exists
      const server = servers.items.find((s: any) => s.id === this.serverId);
      if (server) {
        console.log(`✅ Server ID ${this.serverId} found: ${server.name}`);
        console.log(`✅ Server domain: ${server.domain}`);

        // List a few recent messages to verify we can access them
        try {
          const messages = await this.client.messages.list(this.serverId);
          console.log(`✅ Found ${messages.items.length} messages in server.`);
          if (messages.items.length > 0) {
            console.log(`✅ Most recent message sent to: ${messages.items[0].to[0].email}`);
          }
        } catch (msgError) {
          console.error(`❌ Error listing messages:`, msgError);
        }
      } else {
        console.error(`⚠️ Server ID ${this.serverId} not found in your account!`);
        console.log('Available servers:');
        servers.items.forEach((s: any) => console.log(`- ${s.id}: ${s.name} (${s.domain})`));
      }
    } catch (error) {
      console.error('❌ Failed to connect to Mailosaur API:', error);
    }
  }

  /**
   * Create a new email address with configurable length constraints
   */
  async createEmail(baseName: string, options?: EmailGenerationOptions): Promise<string> {
    // Use provided constraints or defaults
    const constraints: EmailLengthConstraints = {
      maxEmailLength: options?.maxLength || DEFAULT_EMAIL_CONSTRAINTS.maxEmailLength,
      minEmailLength: options?.minLength || DEFAULT_EMAIL_CONSTRAINTS.minEmailLength,
      enforceConstraints: options?.enforceConstraints ?? DEFAULT_EMAIL_CONSTRAINTS.enforceConstraints,
      truncationStrategy: options?.truncationStrategy || DEFAULT_EMAIL_CONSTRAINTS.truncationStrategy,
      preserveUniqueness: options?.preserveUniqueness ?? DEFAULT_EMAIL_CONSTRAINTS.preserveUniqueness
    };

    // Generate email with length constraints
    if (constraints.enforceConstraints) {
      const email = EmailConstraintUtils.generateConstrainedEmail(
        baseName,
        `${this.serverId}.${this.serverDomain}`,
        constraints
      );

      this.createdEmails.push(email);
      console.log(`🔍 Generated constrained Mailosaur email: ${email} (length: ${email.length}/${constraints.maxEmailLength})`);
      console.log(`🔍 Using server ID: ${this.serverId}`);
      console.log(`🔍 Using server domain: ${this.serverDomain}`);

      return email;
    } else {
      // Original pattern for backward compatibility
      const random = Math.random().toString(36).substring(2, 10);
      const email = `${baseName}.${random}@${this.serverId}.${this.serverDomain}`;

      this.createdEmails.push(email);
      console.log(`🔍 Generated Mailosaur email: ${email}`);
      console.log(`🔍 Using server ID: ${this.serverId}`);
      console.log(`🔍 Using server domain: ${this.serverDomain}`);

      return email;
    }
  }

  /**
   * Generate email address with prefix (your proven pattern)
   */
  async generateEmailAddressWithPrefix(prefix: string): Promise<string> {
    // Use a combination of random string and timestamp for uniqueness (your proven pattern)
    const timestamp = new Date().getTime().toString().substring(8, 13); // Last 5 digits of timestamp
    const random = Math.random().toString(36).substring(2, 6); // 4 random alphanumeric characters

    // Ensure the prefix is lowercase and has no spaces (replace spaces with dots)
    const cleanPrefix = prefix.toLowerCase().replace(/\s+/g, '.');

    // Generate the email address
    const email = `${cleanPrefix}.${timestamp}${random}@${this.serverId}.${this.serverDomain}`;

    this.createdEmails.push(email);
    console.log(`🔍 Generated Mailosaur email with prefix ${prefix}: ${email}`);
    return email;
  }

  /**
   * Wait for an email to arrive (your proven pattern)
   */
  async waitForEmail(emailAddress: string, timeout = 60000): Promise<EmailContent> {
    console.log(`📧 Waiting for email to ${emailAddress} (timeout: ${timeout}ms)...`);

    try {
      console.log(`🔍 Searching for emails sent to ${emailAddress} in server ${this.serverId}`);

      // First check if there are any existing messages
      try {
        const messages = await this.client.messages.list(this.serverId, {
          sentTo: emailAddress
        });

        console.log(`🔍 Found ${messages.items.length} existing messages for ${emailAddress}`);

        // If we already have messages, return the latest one
        if (messages.items.length > 0) {
          console.log(`✅ Found existing email with subject: ${messages.items[0].subject}`);
          return this.convertToEmailContent(messages.items[0]);
        }
      } catch (listError) {
        console.error(`❌ Error listing messages for ${emailAddress}:`, listError);
      }

      // Wait for a new message
      console.log(`🔍 Waiting for new email to arrive (timeout: ${timeout}ms)...`);
      const email = await this.client.messages.get(this.serverId, {
        sentTo: emailAddress,
      }, {
        timeout: timeout
      });

      console.log(`✅ Email received for ${emailAddress} with subject: ${email.subject}`);
      return this.convertToEmailContent(email);
    } catch (error) {
      console.error(`❌ Error waiting for email to ${emailAddress}:`, error);
      throw new Error(`Failed to receive email: ${error}`);
    }
  }

  /**
   * Wait for email with subject filter (your proven pattern)
   */
  async waitForEmailWithSubject(emailAddress: string, subject: string, timeout = 60000): Promise<EmailContent> {
    console.log(`📧 Waiting for email to ${emailAddress} with subject "${subject}"...`);

    try {
      const email = await this.client.messages.get(this.serverId, {
        sentTo: emailAddress,
        subject: subject,
      }, {
        timeout: timeout
      });

      console.log(`✅ Email received for ${emailAddress} with subject: ${email.subject}`);
      return this.convertToEmailContent(email);
    } catch (error) {
      console.error(`❌ Error waiting for email with subject "${subject}" to ${emailAddress}:`, error);
      throw error;
    }
  }

  /**
   * Extract confirmation code from email
   */
  async extractConfirmationCode(emailAddress: string): Promise<string> {
    try {
      console.log(`🔍 Extracting confirmation code from email: ${emailAddress}`);

      const emailData = await this.waitForEmail(emailAddress);
      const content = emailData.body || emailData.textContent || '';

      console.log(`📄 Email content length: ${content.length} characters`);

      // Try each pattern until we find a match
      for (const pattern of DEFAULT_CONFIRMATION_PATTERNS) {
        const match = content.match(pattern.regex);
        if (match && match[1]) {
          const code = match[1].trim();
          console.log(`✅ Found confirmation code using pattern '${pattern.name}': ${code}`);
          return code;
        }
      }

      console.log(`❌ No confirmation code found. Email content:`, content.substring(0, 500));
      throw new Error(`No confirmation code found in email to ${emailAddress}`);
    } catch (error) {
      console.error(`❌ Failed to extract confirmation code from ${emailAddress}:`, error);
      throw error;
    }
  }

  /**
   * Extract JDXP reference number from email (your proven pattern)
   */
  async getJDXPReferenceNumber(emailAddress: string, timeoutMs: number = 120000): Promise<string> {
    console.log(`🔍 Looking for JDXP reference number in emails to ${emailAddress}...`);

    try {
      // Try different subject lines that might contain the reference number (your proven pattern)
      const possibleSubjects = [
        'JDXP Membership',
        'Membership',
        'Application',
        'Reference',
        'Confirmation',
        'Request',
        'Submission',
        'Registration'
      ];

      let email = null;

      // Try each subject until we find an email (your proven pattern)
      for (const subject of possibleSubjects) {
        try {
          console.log(`🔍 Trying to find email with subject containing "${subject}"...`);
          email = await this.waitForEmailWithSubject(emailAddress, subject, timeoutMs / possibleSubjects.length);
          if (email) {
            console.log(`✅ Found email with subject: ${email.subject}`);
            break;
          }
        } catch (err) {
          console.log(`⚠️ No email found with subject "${subject}", trying next subject...`);
        }
      }

      // If we still don't have an email, try without a subject filter (your proven pattern)
      if (!email) {
        console.log('🔍 Trying to find any email without subject filter...');
        email = await this.waitForEmail(emailAddress, timeoutMs);
      }

      if (!email || !email.body) {
        console.error('❌ Email body is empty');
        throw new Error('Email body is empty - cannot extract reference number');
      }

      console.log('📧 Email found, extracting reference number...');
      console.log(`📧 Email subject: ${email.subject}`);
      console.log(`📧 Email body preview: ${email.body.substring(0, 200)}...`);

      // Try different regex patterns to extract the reference number (your proven patterns)
      const patterns = [
        /reference number for your application is ([A-Z0-9]{14})/i,
        /reference number[:\s]+([A-Z0-9]{14})/i,
        /reference[:\s]+([A-Z0-9]{14})/i,
        /reference id[:\s]+([A-Z0-9]{14})/i,
        /id[:\s]+([A-Z0-9]{14})/i,
        /number[:\s]+([A-Z0-9]{14})/i,
        /submission[:\s]+([A-Z0-9]{14})/i,
        /application[:\s]+([A-Z0-9]{14})/i,
        /membership[:\s]+([A-Z0-9]{14})/i,
        /request[:\s]+([A-Z0-9]{14})/i,
        /([A-Z0-9]{14})/ // Last resort: just look for any 14-character alphanumeric string
      ];

      // Try each pattern until we find a match (your proven pattern)
      for (const pattern of patterns) {
        console.log(`🔍 Trying pattern: ${pattern}`);
        const match = email.body.match(pattern);
        if (match && match[1]) {
          const referenceNumber = match[1];
          console.log(`✅ Reference number found with pattern ${pattern}: ${referenceNumber}`);
          return referenceNumber;
        }
      }

      // If we get here, we couldn't find a reference number (your proven fallback)
      console.error('❌ Reference number not found in email');
      console.log('⚠️ Using fallback reference number: 00000000000000');
      return '00000000000000';

    } catch (error) {
      console.error(`❌ Error getting reference number from email:`, error);
      // Instead of throwing an error, return a fallback value (your proven pattern)
      console.log('⚠️ Using fallback reference number due to error: 00000000000000');
      return '00000000000000';
    }
  }

  /**
   * Extract password from a welcome email (your proven pattern)
   */
  async getWelcomeEmailPassword(emailAddress: string, timeoutMs: number = 60000): Promise<string> {
    console.log(`🔍 Looking for password in welcome email to ${emailAddress}...`);

    try {
      const email = await this.waitForEmailWithSubject(emailAddress, 'Your JDXP Account has been created', timeoutMs);

      // Extract password using regex - matches all printable ASCII characters (your proven pattern)
      const passwordRegex = /password to access the account is\s+([!-~]{8,})/i;
      const match = email.body?.match(passwordRegex);

      if (match && match[1]) {
        const password = match[1];
        console.log(`✅ Password found: ${password.substring(0, 2)}****`);
        return password;
      } else {
        console.error('❌ Password not found in email');
        throw new Error('Password not found in email');
      }
    } catch (error) {
      console.error(`❌ Error getting password from welcome email:`, error);
      throw error;
    }
  }

  /**
   * Check if an inbox exists (your proven pattern)
   */
  async checkInboxExists(emailAddress: string): Promise<boolean> {
    try {
      // Try to list messages for this email address
      const messages = await this.client.messages.list(this.serverId, {
        sentTo: emailAddress
      });

      // If we get here, the inbox exists
      return true;
    } catch (error) {
      // If we get an error, the inbox might not exist
      return false;
    }
  }

  /**
   * Delete all emails for a specific address (your proven pattern)
   */
  async deleteAllEmails(emailAddress: string): Promise<void> {
    try {
      await this.client.messages.deleteAll(this.serverId, {
        sentTo: emailAddress
      });
      console.log(`✅ All emails deleted for ${emailAddress}`);
    } catch (error) {
      console.error(`❌ Error deleting emails for ${emailAddress}:`, error);
    }
  }

  /**
   * Cleanup individual email
   */
  async cleanup(emailAddress: string): Promise<void> {
    await this.deleteAllEmails(emailAddress);
    this.createdEmails = this.createdEmails.filter(e => e !== emailAddress);
    console.log(`🗑️ Mailosaur email cleaned up: ${emailAddress}`);
  }

  /**
   * Cleanup all emails
   */
  async cleanupAll(): Promise<void> {
    const count = this.createdEmails.length;

    const cleanupPromises = this.createdEmails.map(email => this.deleteAllEmails(email));
    await Promise.allSettled(cleanupPromises);

    this.createdEmails = [];
    console.log(`🗑️ Mailosaur cleanup completed: ${count} emails`);
  }

  /**
   * Validate email length against constraints
   */
  validateEmailLength(email: string, constraints?: EmailLengthConstraints): boolean {
    const effectiveConstraints = constraints || DEFAULT_EMAIL_CONSTRAINTS;
    return EmailConstraintUtils.validateEmailLength(email, effectiveConstraints);
  }

  /**
   * Generate email with specific length constraints
   */
  async generateConstrainedEmail(baseName: string, constraints: EmailLengthConstraints): Promise<string> {
    const email = EmailConstraintUtils.generateConstrainedEmail(
      baseName,
      `${this.serverId}.${this.serverDomain}`,
      constraints
    );

    this.createdEmails.push(email);
    console.log(`🔍 Generated constrained Mailosaur email: ${email} (length: ${email.length}/${constraints.maxEmailLength})`);

    return email;
  }

  /**
   * Convert Mailosaur email to our standard format
   */
  private convertToEmailContent(emailData: any): EmailContent {
    return {
      id: emailData.id || '',
      subject: emailData.subject || '',
      body: emailData.text?.body || '',
      textContent: emailData.text?.body,
      htmlContent: emailData.html?.body,
      from: emailData.from?.email || '',
      to: emailData.to?.map((t: any) => t.email) || [],
      receivedAt: new Date(emailData.received || Date.now())
    };
  }
}
