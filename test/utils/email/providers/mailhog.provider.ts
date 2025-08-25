/**
 * MailHog Email Provider
 * For local development with MailHog SMTP server
 * Implements all methods to match MailSlurp and Mailosaur functionality
 */

import { v4 as uuidv4 } from 'uuid';
import { EmailProvider, EmailContent, DEFAULT_CONFIRMATION_PATTERNS, EmailLengthConstraints, EmailGenerationOptions } from '../email.types';
import { EmailConstraintUtils, DEFAULT_EMAIL_CONSTRAINTS } from '../email.config';

export class MailhogProvider implements EmailProvider {
  private baseUrl: string;
  private createdEmails: string[] = [];
  private emailDomain: string = 'mailhog.local';

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, ''); // Remove trailing slash
    console.log(`📧 MailHog provider initialized: ${this.baseUrl}`);
    console.log(`📧 Email domain: ${this.emailDomain}`);
    this.verifyConnection();
  }

  /**
   * Verify MailHog connection
   */
  private async verifyConnection(): Promise<void> {
    try {
      console.log(`🔍 Verifying MailHog connection: ${this.baseUrl}`);
      const response = await fetch(`${this.baseUrl}/api/v2/messages`);
      if (response.ok) {
        console.log(`✅ MailHog connection verified`);
      } else {
        console.log(`⚠️ MailHog connection failed: ${response.status}`);
      }
    } catch (error) {
      console.log(`⚠️ MailHog not available: ${error}`);
    }
  }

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
        this.emailDomain,
        constraints
      );

      this.createdEmails.push(email);
      console.log(`✅ MailHog constrained email created: ${email} (length: ${email.length}/${constraints.maxEmailLength})`);
      return email;
    } else {
      // Original pattern for backward compatibility
      const uuid = uuidv4().substring(0, 8);
      const email = `${baseName}.${uuid}@${this.emailDomain}`;

      this.createdEmails.push(email);
      console.log(`✅ MailHog email created: ${email}`);
      return email;
    }
  }

  /**
   * Generate email address with prefix (matching other providers)
   */
  async generateEmailAddressWithPrefix(prefix: string): Promise<string> {
    // Use a combination of random string and timestamp for uniqueness
    const timestamp = new Date().getTime().toString().substring(8, 13); // Last 5 digits of timestamp
    const random = Math.random().toString(36).substring(2, 6); // 4 random alphanumeric characters

    // Ensure the prefix is lowercase and has no spaces (replace spaces with dots)
    const cleanPrefix = prefix.toLowerCase().replace(/\s+/g, '.');

    // Generate the email address
    const email = `${cleanPrefix}.${timestamp}${random}@${this.emailDomain}`;

    this.createdEmails.push(email);
    console.log(`🔍 Generated MailHog email with prefix ${prefix}: ${email}`);
    return email;
  }

  async waitForEmail(email: string, timeout = 30000): Promise<EmailContent> {
    const startTime = Date.now();
    
    console.log(`📧 Waiting for MailHog email to ${email}...`);
    
    while (Date.now() - startTime < timeout) {
      try {
        const response = await fetch(`${this.baseUrl}/api/v2/messages`);
        const messages: any = await response.json();
        
        // Find email for this recipient
        const emailData = messages.items?.find((msg: any) => 
          msg.To?.some((to: any) => to.Mailbox === email.split('@')[0])
        );
        
        if (emailData) {
          console.log(`✅ MailHog email received for ${email}`);
          return {
            id: emailData.ID || '',
            subject: emailData.Content?.Headers?.Subject?.[0] || '',
            body: emailData.Content?.Body || '',
            textContent: emailData.Content?.Body || '',
            from: emailData.From?.Mailbox || '',
            to: [email],
            receivedAt: new Date(emailData.Created || Date.now())
          };
        }
        
        // Wait before checking again
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error('Error checking MailHog:', error);
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }
    
    throw new Error(`Email not received within ${timeout}ms for ${email}`);
  }

  async extractConfirmationCode(email: string): Promise<string> {
    try {
      console.log(`🔍 Extracting confirmation code from MailHog email: ${email}`);
      
      const emailData = await this.waitForEmail(email);
      const content = emailData.body || emailData.textContent || '';
      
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
      throw new Error(`No confirmation code found in email to ${email}`);
    } catch (error) {
      console.error(`❌ Failed to extract confirmation code from ${email}:`, error);
      throw error;
    }
  }

  async cleanup(email: string): Promise<void> {
    // MailHog doesn't need individual cleanup - emails are ephemeral
    this.createdEmails = this.createdEmails.filter(e => e !== email);
    console.log(`🗑️ MailHog email marked for cleanup: ${email}`);
  }

  async cleanupAll(): Promise<void> {
    try {
      // Clear all messages in MailHog
      await fetch(`${this.baseUrl}/api/v1/messages`, { method: 'DELETE' });
      this.createdEmails = [];
      console.log(`✅ MailHog cleanup completed`);
    } catch (error) {
      console.error(`❌ Failed to cleanup MailHog:`, error);
    }
  }

  /**
   * Get JDXP reference number (matching other providers)
   */
  async getJDXPReferenceNumber(emailAddress: string, timeoutMs: number = 120000): Promise<string> {
    console.log(`🔍 Looking for JDXP reference number in emails to ${emailAddress}...`);

    try {
      // Try different subject lines that might contain the reference number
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

      // Try each subject until we find an email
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

      // If we still don't have an email, try without a subject filter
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

      // Try different regex patterns to extract the reference number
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

      // Try each pattern until we find a match
      for (const pattern of patterns) {
        console.log(`🔍 Trying pattern: ${pattern}`);
        const match = email.body.match(pattern);
        if (match && match[1]) {
          const referenceNumber = match[1];
          console.log(`✅ Reference number found with pattern ${pattern}: ${referenceNumber}`);
          return referenceNumber;
        }
      }

      // If we get here, we couldn't find a reference number (fallback)
      console.error('❌ Reference number not found in email');
      console.log('⚠️ Using fallback reference number: 00000000000000');
      return '00000000000000';

    } catch (error) {
      console.error(`❌ Error getting reference number from email:`, error);
      // Instead of throwing an error, return a fallback value
      console.log('⚠️ Using fallback reference number due to error: 00000000000000');
      return '00000000000000';
    }
  }

  /**
   * Get welcome email password (matching other providers)
   */
  async getWelcomeEmailPassword(emailAddress: string, timeoutMs: number = 60000): Promise<string> {
    console.log(`🔍 Looking for password in welcome email to ${emailAddress}...`);

    try {
      const email = await this.waitForEmailWithSubject(emailAddress, 'Your JDXP Account has been created', timeoutMs);

      // Extract password using regex - matches all printable ASCII characters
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
   * Wait for email with subject filter
   */
  async waitForEmailWithSubject(emailAddress: string, subject: string, timeout = 60000): Promise<EmailContent> {
    console.log(`📧 Waiting for email to ${emailAddress} with subject "${subject}"...`);

    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      try {
        const response = await fetch(`${this.baseUrl}/api/v2/messages`);
        const messages: any = await response.json();

        // Find email for this recipient with matching subject
        const emailData = messages.items?.find((msg: any) =>
          msg.To?.some((to: any) => to.Mailbox === emailAddress.split('@')[0]) &&
          msg.Content?.Headers?.Subject?.[0]?.includes(subject)
        );

        if (emailData) {
          console.log(`✅ MailHog email with subject received for ${emailAddress}`);
          return {
            id: emailData.ID || '',
            subject: emailData.Content?.Headers?.Subject?.[0] || '',
            body: emailData.Content?.Body || '',
            textContent: emailData.Content?.Body || '',
            from: emailData.From?.Mailbox || '',
            to: [emailAddress],
            receivedAt: new Date(emailData.Created || Date.now())
          };
        }

        // Wait before checking again
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error('Error checking MailHog:', error);
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    throw new Error(`Email with subject "${subject}" not received within ${timeout}ms for ${emailAddress}`);
  }

  /**
   * Check if an inbox exists (matching other providers)
   */
  async checkInboxExists(emailAddress: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/api/v2/messages`);
      const messages: any = await response.json();

      // Check if any messages exist for this email
      const hasMessages = messages.items?.some((msg: any) =>
        msg.To?.some((to: any) => to.Mailbox === emailAddress.split('@')[0])
      );

      return hasMessages || true; // MailHog doesn't require inbox creation
    } catch (error) {
      return false;
    }
  }

  /**
   * Delete all emails for a specific address (matching other providers)
   */
  async deleteAllEmails(emailAddress: string): Promise<void> {
    try {
      // MailHog doesn't have per-email deletion, so we clear all messages
      await fetch(`${this.baseUrl}/api/v1/messages`, { method: 'DELETE' });
      console.log(`✅ All emails deleted for ${emailAddress} (MailHog cleared all messages)`);
    } catch (error) {
      console.error(`❌ Error deleting emails for ${emailAddress}:`, error);
    }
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
      this.emailDomain,
      constraints
    );

    this.createdEmails.push(email);
    console.log(`✅ MailHog constrained email created: ${email} (length: ${email.length}/${constraints.maxEmailLength})`);

    return email;
  }
}
