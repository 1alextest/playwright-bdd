/**
 * Email Service Configuration
 * Centralized configuration for all email providers with configurable length constraints
 */

import { EmailConfig, EmailLengthConstraints } from './email.types';

// Default email length constraints for database compatibility
export const DEFAULT_EMAIL_CONSTRAINTS: EmailLengthConstraints = {
  maxEmailLength: parseInt(process.env.EMAIL_MAX_LENGTH || '50'), // Database constraint
  minEmailLength: parseInt(process.env.EMAIL_MIN_LENGTH || '10'), // Basic validation
  enforceConstraints: process.env.EMAIL_ENFORCE_CONSTRAINTS !== 'false', // Default: true
  truncationStrategy: (process.env.EMAIL_TRUNCATION_STRATEGY as any) || 'compress', // compress, truncate, error
  preserveUniqueness: process.env.EMAIL_PRESERVE_UNIQUENESS !== 'false' // Default: true
};

export const emailConfig: EmailConfig = {
  provider: (process.env.EMAIL_PROVIDER as any) || 'mailslurp',
  timeout: parseInt(process.env.EMAIL_TIMEOUT || '45000'),
  retries: parseInt(process.env.EMAIL_RETRIES || '3'),
  cleanup: process.env.EMAIL_CLEANUP === 'true' || process.env.CI === 'true',
  apiKey: process.env.MAILSLURP_API_KEY || process.env.MAILOSAUR_API_KEY,
  baseUrl: process.env.MAILHOG_URL || 'http://localhost:8025',
  serverId: process.env.MAILOSAUR_SERVER_ID || 'lenzmjvj',
  serverDomain: process.env.MAILOSAUR_SERVER_DOMAIN || 'mailosaur.net',
  lengthConstraints: DEFAULT_EMAIL_CONSTRAINTS
};

export const getEmailConfig = (): EmailConfig => {
  // Validate required configuration based on provider
  switch (emailConfig.provider) {
    case 'mailslurp':
      if (!process.env.MAILSLURP_API_KEY) {
        throw new Error('MAILSLURP_API_KEY environment variable is required when using mailslurp provider. Please set it in your .env file.');
      }
      console.log(`📧 MailSlurp configured with API key: ${process.env.MAILSLURP_API_KEY.substring(0, 8)}...`);
      break;

    case 'mailosaur':
      if (!process.env.MAILOSAUR_API_KEY) {
        throw new Error('MAILOSAUR_API_KEY environment variable is required when using mailosaur provider. Please set it in your .env file.');
      }
      if (!emailConfig.serverId) {
        throw new Error('MAILOSAUR_SERVER_ID environment variable is required when using mailosaur provider. Please set it in your .env file.');
      }
      console.log(`📧 Mailosaur configured with server: ${emailConfig.serverId}@${emailConfig.serverDomain}`);
      break;

    case 'mailhog':
      if (!emailConfig.baseUrl) {
        throw new Error('MAILHOG_URL environment variable is required when using mailhog provider. Please set it in your .env file.');
      }
      console.log(`📧 MailHog configured at: ${emailConfig.baseUrl}`);
      break;

    default:
      throw new Error(`Unknown email provider: ${emailConfig.provider}. Supported providers: mailslurp, mailosaur, mailhog`);
  }

  console.log(`📧 Email service configured: ${emailConfig.provider} (timeout: ${emailConfig.timeout}ms)`);
  console.log(`📧 Email constraints: max=${emailConfig.lengthConstraints?.maxEmailLength}, strategy=${emailConfig.lengthConstraints?.truncationStrategy}`);
  return emailConfig;
};

// Environment-specific configurations
export const environments = {
  development: {
    provider: 'mailhog' as const,    // Local development - fast and free
    timeout: 30000,
    cleanup: false
  },

  test: {
    provider: 'mailslurp' as const,  // Default for testing - auto-cleanup
    timeout: 45000,
    cleanup: true
  },

  ci: {
    provider: 'mailslurp' as const,  // CI/CD - reliable with auto-cleanup
    timeout: 60000,
    cleanup: true
  },

  staging: {
    provider: 'mailosaur' as const,  // Staging - stable and persistent
    timeout: 45000,
    cleanup: false
  },

  production: {
    provider: 'mailosaur' as const,  // Production tests - most stable
    timeout: 60000,
    cleanup: false
  }
};

export const getEnvironmentConfig = (env: string = process.env.NODE_ENV || 'development') => {
  return environments[env as keyof typeof environments] || environments.development;
};

/**
 * Email Length Constraint Utilities
 */
export const EmailConstraintUtils = {
  /**
   * Validate email length against constraints
   */
  validateEmailLength(email: string, constraints: EmailLengthConstraints = DEFAULT_EMAIL_CONSTRAINTS): boolean {
    const length = email.length;
    return length >= constraints.minEmailLength && length <= constraints.maxEmailLength;
  },

  /**
   * Apply length constraints to an email address
   */
  applyConstraints(email: string, constraints: EmailLengthConstraints = DEFAULT_EMAIL_CONSTRAINTS): string {
    if (!constraints.enforceConstraints) {
      return email;
    }

    const length = email.length;

    // Check if email is within constraints
    if (length >= constraints.minEmailLength && length <= constraints.maxEmailLength) {
      return email;
    }

    // Handle email that's too long
    if (length > constraints.maxEmailLength) {
      switch (constraints.truncationStrategy) {
        case 'error':
          throw new Error(`Email length ${length} exceeds maximum allowed length ${constraints.maxEmailLength}: ${email}`);

        case 'truncate':
          return this.truncateEmail(email, constraints.maxEmailLength, constraints.preserveUniqueness);

        case 'compress':
          return this.compressEmail(email, constraints.maxEmailLength, constraints.preserveUniqueness);

        default:
          return this.compressEmail(email, constraints.maxEmailLength, constraints.preserveUniqueness);
      }
    }

    // Handle email that's too short (pad if needed)
    if (length < constraints.minEmailLength) {
      return this.padEmail(email, constraints.minEmailLength);
    }

    return email;
  },

  /**
   * Truncate email while preserving domain and uniqueness
   */
  truncateEmail(email: string, maxLength: number, preserveUniqueness: boolean = true): string {
    if (email.length <= maxLength) return email;

    const [localPart, domain] = email.split('@');
    const domainLength = domain.length + 1; // +1 for @
    const availableLocalLength = maxLength - domainLength;

    if (availableLocalLength < 3) {
      throw new Error(`Cannot truncate email to ${maxLength} characters while preserving domain: ${email}`);
    }

    let truncatedLocal = localPart.substring(0, availableLocalLength);

    // Preserve uniqueness by keeping some random characters at the end
    if (preserveUniqueness && localPart.length > availableLocalLength) {
      const uniquePart = localPart.substring(localPart.length - 4); // Last 4 chars for uniqueness
      const prefixLength = availableLocalLength - 4;
      if (prefixLength > 0) {
        truncatedLocal = localPart.substring(0, prefixLength) + uniquePart;
      }
    }

    return `${truncatedLocal}@${domain}`;
  },

  /**
   * Compress email by removing unnecessary characters while preserving uniqueness
   */
  compressEmail(email: string, maxLength: number, preserveUniqueness: boolean = true): string {
    if (email.length <= maxLength) return email;

    const [localPart, domain] = email.split('@');
    const domainLength = domain.length + 1; // +1 for @
    const availableLocalLength = maxLength - domainLength;

    if (availableLocalLength < 3) {
      throw new Error(`Cannot compress email to ${maxLength} characters while preserving domain: ${email}`);
    }

    // Extract meaningful parts
    const parts = localPart.split(/[-._]/);
    let compressed = '';
    let uniqueId = '';

    // Find unique identifier (usually timestamp or random string)
    for (const part of parts) {
      if (/^[a-f0-9]{8,}$/.test(part) || /^\d{10,}$/.test(part)) {
        uniqueId = part.substring(0, 6); // Keep first 6 chars of unique ID
        break;
      }
    }

    // Build compressed local part
    if (parts.length > 0) {
      // Take first part (usually the base name) and compress it
      const baseName = parts[0];
      const baseLength = Math.min(baseName.length, availableLocalLength - uniqueId.length - 1);
      compressed = baseName.substring(0, baseLength);

      if (uniqueId && preserveUniqueness) {
        compressed += uniqueId;
      }
    }

    // Ensure we don't exceed available length
    if (compressed.length > availableLocalLength) {
      compressed = compressed.substring(0, availableLocalLength);
    }

    return `${compressed}@${domain}`;
  },

  /**
   * Pad email to minimum length (rarely needed)
   */
  padEmail(email: string, minLength: number): string {
    if (email.length >= minLength) return email;

    const [localPart, domain] = email.split('@');
    const padding = 'x'.repeat(minLength - email.length);
    return `${localPart}${padding}@${domain}`;
  },

  /**
   * Generate email with specific length constraints
   */
  generateConstrainedEmail(baseName: string, domain: string, constraints: EmailLengthConstraints): string {
    const domainPart = `@${domain}`;
    const availableLocalLength = constraints.maxEmailLength - domainPart.length;

    if (availableLocalLength < constraints.minEmailLength - domainPart.length) {
      throw new Error(`Cannot generate email with constraints: max=${constraints.maxEmailLength}, min=${constraints.minEmailLength}, domain=${domain}`);
    }

    // Generate unique identifier
    const timestamp = Date.now().toString().slice(-6); // Last 6 digits
    const random = Math.random().toString(36).substring(2, 6); // 4 random chars
    const uniqueId = `${timestamp}${random}`; // 10 chars total

    // Calculate base name length
    const baseLength = Math.max(1, availableLocalLength - uniqueId.length - 1); // -1 for separator
    const truncatedBase = baseName.substring(0, baseLength);

    const localPart = `${truncatedBase}${uniqueId}`;
    const email = `${localPart}${domainPart}`;

    // Validate the generated email
    if (!this.validateEmailLength(email, constraints)) {
      throw new Error(`Generated email does not meet constraints: ${email} (length: ${email.length})`);
    }

    return email;
  }
};
