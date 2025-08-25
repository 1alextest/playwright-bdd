/**
 * Mailslurp Email Provider
 * Implementation based on proven pattern with inbox caching and logical keys
 */

import { MailSlurp, InboxDto } from 'mailslurp-client';
import { EmailProvider, EmailContent, DEFAULT_CONFIRMATION_PATTERNS, EmailLengthConstraints, EmailGenerationOptions } from '../email.types';
import { EmailConstraintUtils, DEFAULT_EMAIL_CONSTRAINTS } from '../email.config';

export class MailslurpProvider implements EmailProvider {
  private mailslurp: MailSlurp;
  private inboxes = new Map<string, InboxDto>(); // logicalKey -> InboxDto
  private createdInboxes: string[] = []; // Track inbox IDs for cleanup

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('Mailslurp API key is required');
    }

    this.mailslurp = new MailSlurp({
      apiKey,
      basePath: 'https://api.mailslurp.com'
    });
    console.log('📧 Mailslurp provider initialized');
  }

  async createEmail(logicalKey: string, options?: EmailGenerationOptions): Promise<string> {
    try {
      // Check if inbox already exists for this logical key
      if (this.inboxes.has(logicalKey)) {
        const existingInbox = this.inboxes.get(logicalKey)!;
        console.log(`📧 Reusing existing inbox for ${logicalKey}: ${existingInbox.emailAddress}`);
        return existingInbox.emailAddress!;
      }

      console.log(`📧 Creating Mailslurp inbox for logical key: ${logicalKey}`);

      // Create inbox with expiry and tags (following your proven pattern)
      const inbox = await this.mailslurp.inboxController.createInbox({
        name: logicalKey,
        description: `Test inbox for ${logicalKey} - ${new Date().toISOString()}`,
        useDomainPool: false,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour expiry
        tags: ['test', 'automation', logicalKey.toLowerCase()]
      });

      if (!inbox.emailAddress || !inbox.id) {
        throw new Error('Failed to create inbox - missing email address or ID');
      }

      // Store mapping by logical key (your pattern)
      this.inboxes.set(logicalKey, inbox);
      this.createdInboxes.push(inbox.id);

      console.log(`✅ Created email: ${inbox.emailAddress} (ID: ${inbox.id}) for key: ${logicalKey}`);
      return inbox.emailAddress;
    } catch (error) {
      console.error('❌ Failed to create Mailslurp inbox:', error);

      // Enhanced error reporting for API issues
      if (error && typeof error === 'object' && 'status' in error) {
        const status = (error as any).status;
        if (status === 426) {
          throw new Error(`MailSlurp API quota exceeded or rate limited (HTTP 426). Check your MailSlurp dashboard for usage limits.`);
        } else if (status === 401) {
          throw new Error(`MailSlurp API authentication failed (HTTP 401). Check your MAILSLURP_API_KEY.`);
        } else if (status === 403) {
          throw new Error(`MailSlurp API access forbidden (HTTP 403). Check your API key permissions.`);
        } else {
          throw new Error(`MailSlurp API error (HTTP ${status}): ${error}`);
        }
      }

      throw new Error(`Failed to create email: ${error}`);
    }
  }

  async waitForEmail(emailOrKey: string, timeout = 45000): Promise<EmailContent> {
    const inboxId = this.resolveInboxId(emailOrKey);
    if (!inboxId) {
      throw new Error(`No inbox found for: ${emailOrKey}`);
    }

    try {
      console.log(`📧 Waiting for email to inbox ${inboxId} (timeout: ${timeout}ms)...`);

      // Wait for email to arrive (your proven pattern)
      const emailData = await this.mailslurp.waitForLatestEmail(
        inboxId,
        timeout,
        true // unread only
      );

      console.log(`✅ Email received for ${emailOrKey}`);

      // Convert to our standard format
      return {
        id: emailData.id || '',
        subject: emailData.subject || '',
        body: emailData.body || '',
        textContent: emailData.body || '',
        htmlContent: emailData.body || undefined,
        from: emailData.from || '',
        to: emailData.to || [emailOrKey],
        receivedAt: new Date(emailData.createdAt || Date.now())
      };
    } catch (error) {
      console.error(`❌ Failed to receive email for ${emailOrKey}:`, error);
      throw new Error(`Failed to receive email: ${error}`);
    }
  }

  /**
   * Wait for email with subject filtering and fallback (your proven pattern)
   */
  async waitForEmailWithSubject(emailOrKey: string, subjectFilter: string, timeout = 45000): Promise<EmailContent> {
    const inboxId = this.resolveInboxId(emailOrKey);
    if (!inboxId) {
      throw new Error(`No inbox found for: ${emailOrKey}`);
    }

    try {
      console.log(`📧 Waiting for email with subject "${subjectFilter}" to ${emailOrKey}...`);

      // Try waitForLatestEmail first
      const emailData = await this.mailslurp.waitForLatestEmail(inboxId, timeout, true);

      // Check if subject matches
      if (emailData.subject && emailData.subject.includes(subjectFilter)) {
        console.log(`✅ Email with matching subject received for ${emailOrKey}`);
        return this.convertToEmailContent(emailData, emailOrKey);
      }

      // Fallback: search recent emails for matching subject (your pattern)
      console.log(`🔍 Subject doesn't match, searching recent emails...`);
      const emails = await this.mailslurp.getEmails(inboxId, { limit: 10 });
      const matchingEmails = emails
        .filter(e => e.subject && e.subject.includes(subjectFilter))
        .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

      if (matchingEmails.length > 0) {
        console.log(`✅ Found matching email in recent emails for ${emailOrKey}`);
        return this.convertToEmailContent(matchingEmails[0], emailOrKey);
      }

      throw new Error(`No email with subject "${subjectFilter}" found`);
    } catch (error) {
      console.error(`❌ Failed to receive email with subject "${subjectFilter}" for ${emailOrKey}:`, error);
      throw error;
    }
  }

  /**
   * Resolve inbox ID from logical key or email address (your pattern)
   */
  private resolveInboxId(emailOrKey: string): string | null {
    // First, check if it's a logical key in our cache
    const inbox = this.inboxes.get(emailOrKey);
    if (inbox) {
      return inbox.id!;
    }

    // Check if any inbox has this email address
    for (const inboxDto of this.inboxes.values()) {
      if (inboxDto.emailAddress === emailOrKey) {
        return inboxDto.id!;
      }
    }

    // If it looks like an email address, try to extract inbox ID from it
    if (emailOrKey.includes('@')) {
      let inboxId = emailOrKey.split('@')[0];
      if (inboxId.startsWith('user-')) {
        inboxId = inboxId.replace('user-', '');
      }
      return inboxId;
    }

    return null;
  }

  /**
   * Convert MailSlurp email to our standard format
   */
  private convertToEmailContent(emailData: any, emailOrKey: string): EmailContent {
    return {
      id: emailData.id || '',
      subject: emailData.subject || '',
      body: emailData.body || emailData.textContent || '',
      textContent: emailData.textContent,
      htmlContent: emailData.body,
      from: emailData.from || '',
      to: emailData.to || [emailOrKey],
      receivedAt: new Date(emailData.createdAt || Date.now())
    };
  }

  async extractConfirmationCode(emailOrKey: string): Promise<string> {
    try {
      console.log(`🔍 Extracting confirmation code from: ${emailOrKey}`);

      const emailData = await this.waitForEmail(emailOrKey);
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

      // If no pattern matches, log the content for debugging
      console.log(`❌ No confirmation code found. Email content:`, content.substring(0, 500));
      throw new Error(`No confirmation code found in email to ${emailOrKey}`);
    } catch (error) {
      console.error(`❌ Failed to extract confirmation code from ${emailOrKey}:`, error);
      throw error;
    }
  }

  /**
   * Extract JDXP reference number from email (following your proven Mailosaur pattern)
   */
  async extractReferenceNumber(emailOrKey: string, timeoutMs: number = 120000): Promise<string> {
    try {
      console.log(`🔍 Looking for JDXP reference number in emails to ${emailOrKey}...`);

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

      let emailData = null;

      // Try each subject until we find an email (your proven pattern)
      for (const subject of possibleSubjects) {
        try {
          console.log(`🔍 Trying to find email with subject containing "${subject}"...`);
          emailData = await this.waitForEmailWithSubject(emailOrKey, subject, timeoutMs / possibleSubjects.length);
          if (emailData) {
            console.log(`✅ Found email with subject: ${emailData.subject}`);
            break;
          }
        } catch (err) {
          console.log(`⚠️ No email found with subject "${subject}", trying next subject...`);
        }
      }

      // If we still don't have an email, try without a subject filter (your proven pattern)
      if (!emailData) {
        console.log('🔍 Trying to find any email without subject filter...');
        emailData = await this.waitForEmail(emailOrKey, timeoutMs);
      }

      const content = emailData.body || emailData.textContent || '';

      if (!content) {
        console.error('❌ Email body is empty');
        throw new Error('Email body is empty - cannot extract reference number');
      }

      console.log('📧 Email found, extracting reference number...');
      console.log(`📧 Email subject: ${emailData.subject}`);
      console.log(`📧 Email body preview: ${content.substring(0, 200)}...`);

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
        const match = content.match(pattern);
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
   * Extract password from a welcome email (following your proven Mailosaur pattern)
   */
  async getWelcomeEmailPassword(emailOrKey: string, timeoutMs: number = 60000): Promise<string> {
    try {
      console.log(`🔍 Looking for password in welcome email to ${emailOrKey}...`);

      const emailData = await this.waitForEmailWithSubject(emailOrKey, 'Your JDXP Account has been created', timeoutMs);
      const content = emailData.body || emailData.textContent || '';

      // Extract password using regex - matches all printable ASCII characters (your proven pattern)
      const passwordRegex = /password to access the account is\s+([!-~]{8,})/i;
      const match = content.match(passwordRegex);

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
   * Generate email address with prefix (following your proven Mailosaur pattern)
   */
  async generateEmailAddressWithPrefix(prefix: string): Promise<string> {
    // Use a combination of random string and timestamp for uniqueness (your proven pattern)
    const timestamp = new Date().getTime().toString().substring(8, 13); // Last 5 digits of timestamp
    const random = Math.random().toString(36).substring(2, 6); // 4 random alphanumeric characters

    // Ensure the prefix is lowercase and has no spaces (replace spaces with dots)
    const cleanPrefix = prefix.toLowerCase().replace(/\s+/g, '.');

    // Create inbox with the generated name
    const logicalKey = `${cleanPrefix}.${timestamp}${random}`;
    const email = await this.createEmail(logicalKey);

    console.log(`🔍 Generated MailSlurp email with prefix ${prefix}: ${email}`);
    return email;
  }

  /**
   * Delete all emails for a specific inbox (following your proven Mailosaur pattern)
   */
  async deleteAllEmails(emailOrKey: string): Promise<void> {
    const inboxId = this.resolveInboxId(emailOrKey);
    if (!inboxId) {
      console.log(`⚠️ No inbox found for email deletion: ${emailOrKey}`);
      return;
    }

    try {
      // MailSlurp doesn't have a direct "delete all emails" method,
      // but we can delete the entire inbox and recreate it
      await this.mailslurp.deleteInbox(inboxId);

      // Remove from cache
      for (const [key, inbox] of this.inboxes.entries()) {
        if (inbox.id === inboxId) {
          this.inboxes.delete(key);
          break;
        }
      }

      console.log(`✅ All emails deleted for ${emailOrKey} (inbox deleted)`);
    } catch (error) {
      console.error(`❌ Error deleting emails for ${emailOrKey}:`, error);
    }
  }

  /**
   * Get inbox by logical key
   */
  getInbox(logicalKey: string): InboxDto | null {
    return this.inboxes.get(logicalKey) || null;
  }

  /**
   * Get email address by logical key
   */
  getEmailAddress(logicalKey: string): string | null {
    const inbox = this.inboxes.get(logicalKey);
    return inbox?.emailAddress || null;
  }

  /**
   * Get inbox ID by logical key
   */
  getInboxId(logicalKey: string): string | null {
    const inbox = this.inboxes.get(logicalKey);
    return inbox?.id || null;
  }

  /**
   * Check if inbox exists for logical key
   */
  hasInbox(logicalKey: string): boolean {
    return this.inboxes.has(logicalKey);
  }

  async cleanup(emailOrKey: string): Promise<void> {
    const inboxId = this.resolveInboxId(emailOrKey);
    if (!inboxId) {
      console.log(`⚠️ No inbox found for cleanup: ${emailOrKey}`);
      return;
    }

    try {
      await this.mailslurp.deleteInbox(inboxId);

      // Remove from cache by finding the logical key
      for (const [key, inbox] of this.inboxes.entries()) {
        if (inbox.id === inboxId) {
          this.inboxes.delete(key);
          break;
        }
      }

      this.createdInboxes = this.createdInboxes.filter(id => id !== inboxId);
      console.log(`🗑️ Cleaned up inbox: ${emailOrKey}`);
    } catch (error) {
      console.error(`❌ Failed to cleanup inbox ${emailOrKey}:`, error);
      // Don't throw - cleanup failures shouldn't break tests
    }
  }

  async cleanupAll(): Promise<void> {
    console.log(`🗑️ Cleaning up ${this.createdInboxes.length} Mailslurp inboxes...`);

    const cleanupPromises = this.createdInboxes.map(async (inboxId) => {
      try {
        await this.mailslurp.deleteInbox(inboxId);
        console.log(`✅ Deleted inbox: ${inboxId}`);
      } catch (error) {
        console.error(`❌ Failed to delete inbox ${inboxId}:`, error);
      }
    });

    await Promise.allSettled(cleanupPromises);

    this.inboxes.clear();
    this.createdInboxes = [];
    console.log(`✅ Mailslurp cleanup completed`);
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
    // For MailSlurp, we need to create a logical key that will result in a constrained email
    const constrainedKey = EmailConstraintUtils.generateConstrainedEmail(
      baseName,
      'mailslurp.com', // Approximate domain for length calculation
      constraints
    ).split('@')[0]; // Use only the local part as logical key

    const email = await this.createEmail(constrainedKey, {
      maxLength: constraints.maxEmailLength,
      minLength: constraints.minEmailLength,
      enforceConstraints: constraints.enforceConstraints,
      truncationStrategy: constraints.truncationStrategy,
      preserveUniqueness: constraints.preserveUniqueness
    });

    console.log(`🔍 Generated constrained MailSlurp email: ${email} (length: ${email.length}/${constraints.maxEmailLength})`);

    return email;
  }
}
