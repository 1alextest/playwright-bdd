/**
 * Email Service Types and Interfaces
 * Shared types for all email providers and services
 */

export interface EmailContent {
  id: string;
  subject: string;
  body: string;
  textContent?: string;
  htmlContent?: string;
  from: string;
  to: string[];
  receivedAt: Date;
  attachments?: EmailAttachment[];
}

export interface EmailAttachment {
  filename: string;
  contentType: string;
  size: number;
  content?: Buffer;
}

export interface EmailGenerationOptions {
  maxLength?: number;
  minLength?: number;
  enforceConstraints?: boolean;
  truncationStrategy?: 'truncate' | 'compress' | 'error';
  preserveUniqueness?: boolean;
}

export interface EmailProvider {
  createEmail(baseName: string, options?: EmailGenerationOptions): Promise<string>;
  waitForEmail(email: string, timeout?: number): Promise<EmailContent>;
  extractConfirmationCode(email: string): Promise<string>;
  cleanup(email: string): Promise<void>;
  cleanupAll(): Promise<void>;
  validateEmailLength(email: string, constraints?: EmailLengthConstraints): boolean;
  generateConstrainedEmail(baseName: string, constraints: EmailLengthConstraints): Promise<string>;
}

export interface EmailLengthConstraints {
  maxEmailLength: number;
  minEmailLength: number;
  enforceConstraints: boolean;
  truncationStrategy: 'truncate' | 'compress' | 'error';
  preserveUniqueness: boolean;
}

export interface EmailConfig {
  provider: 'mailslurp' | 'mailhog' | 'mailosaur';
  timeout: number;
  retries: number;
  cleanup: boolean;
  apiKey?: string;
  baseUrl?: string;
  serverId?: string;
  serverDomain?: string;
  lengthConstraints?: EmailLengthConstraints;
}

export interface ConfirmationCodePattern {
  name: string;
  regex: RegExp;
  description: string;
}

export interface EmailServiceOptions {
  config?: Partial<EmailConfig>;
  patterns?: ConfirmationCodePattern[];
}

export interface InboxInfo {
  id: string;
  email: string;
  name?: string;
  description?: string;
  createdAt: Date;
}

export interface EmailWaitOptions {
  timeout?: number;
  unreadOnly?: boolean;
  since?: Date;
  retries?: number;
}

// Common confirmation code patterns
export const DEFAULT_CONFIRMATION_PATTERNS: ConfirmationCodePattern[] = [
  {
    name: 'standard_6_digit',
    regex: /\b([A-Z0-9]{6})\b/,
    description: '6-digit alphanumeric code'
  },
  {
    name: 'confirmation_code_label',
    regex: /confirmation code[:\s]*([A-Z0-9]{4,})/i,
    description: 'Code following "confirmation code" label'
  },
  {
    name: 'verification_code_label',
    regex: /verification code[:\s]*([A-Z0-9]{4,})/i,
    description: 'Code following "verification code" label'
  },
  {
    name: 'code_label',
    regex: /\bcode[:\s]*([A-Z0-9]{4,})/i,
    description: 'Code following "code" label'
  },
  {
    name: 'otp_pattern',
    regex: /\b([0-9]{4,8})\b/,
    description: 'Numeric OTP pattern'
  }
];
