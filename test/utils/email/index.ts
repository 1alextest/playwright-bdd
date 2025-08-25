/**
 * Email Utils - Main Export
 * Consolidated single source of truth for all email-related functionality
 * Import from here across all modules for consistency
 */

// Main consolidated service
export { EmailService } from './email.service';
import { EmailService } from './email.service';

// Types and interfaces
export type {
  EmailContent,
  EmailProvider,
  EmailConfig,
  ConfirmationCodePattern,
  EmailServiceOptions,
  InboxInfo,
  EmailWaitOptions,
  EmailAttachment
} from './email.types';

// Configuration
export { getEmailConfig, getEnvironmentConfig, emailConfig } from './email.config';

// Constants
export { DEFAULT_CONFIRMATION_PATTERNS } from './email.types';

// Providers (for advanced usage)
export { MailslurpProvider } from './providers/mailslurp.provider';
export { MailhogProvider } from './providers/mailhog.provider';
export { MailosaurProvider } from './providers/mailosaur.provider';

// ============================================================================
// CONVENIENCE FUNCTIONS (All use the same EmailService instance)
// ============================================================================

// Singleton instance for consistent behavior
const emailService = new EmailService();

// Main service creation
export const createEmailService = () => new EmailService();

// Quick access to proven methods (following your Mailosaur patterns)
export const generateEmailWithPrefix = async (prefix: string) => {
  return await emailService.generateEmailWithPrefix(prefix);
};

export const getJDXPReferenceNumber = async (emailOrKey: string, timeoutMs?: number) => {
  return await emailService.getJDXPReferenceNumber(emailOrKey, timeoutMs);
};

export const getWelcomeEmailPassword = async (emailOrKey: string, timeoutMs?: number) => {
  return await emailService.getWelcomeEmailPassword(emailOrKey, timeoutMs);
};

// Inbox management functions
export const createInbox = async (logicalKey: string) => {
  return await emailService.createInbox(logicalKey);
};

export const getEmailAddress = (logicalKey: string) => {
  return emailService.getEmailAddress(logicalKey);
};

export const setupMembershipEmails = async () => {
  return await emailService.setupMembershipEmails();
};

// Email placeholder processing
export const processEmailPlaceholders = async (data: any) => {
  return await emailService.processEmailPlaceholders(data);
};

// Unique data processing ([@Unique-email] tags and UUID-based naming)
export const processUniqueData = async (data: any) => {
  return await emailService.processUniqueData(data);
};

// Utility functions
export const compareReferenceNumbers = async (displayedRef: string, emailKey: string) => {
  return await emailService.compareReferenceNumbers(displayedRef, emailKey);
};

export const getEmailStats = () => {
  return emailService.getStats();
};

export const cleanupAllEmails = async () => {
  return await emailService.cleanupAll();
};

// Common email keys
export const EMAIL_KEYS = {
  COMPANY_REP: 'CompanyRepEmail',
  FIRST_ADMIN: 'firstAdmin',
  SECOND_ADMIN: 'secondAdmin',
  THIRD_ADMIN: 'thirdAdmin',
  FOURTH_ADMIN: 'fourthAdmin',
  FIFTH_ADMIN: 'fifthAdmin',
  PRIMARY_CONTACT: 'primaryContact',
  LOCAL_REP: 'localRep',
  COMPANY_REP_2: 'companyRep2'
} as const;

// Export unique data generator for advanced usage
export { UniqueDataGenerator, uniqueDataGenerator } from './unique-data-generator';
