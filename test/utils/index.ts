/**
 * Test Utils - Main Export
 * Single source of truth for all test utilities across all modules
 */

// Email utilities
export * from './email';

// Data generation utilities  
export * from './data/user-generator';

// Re-export commonly used items for convenience
export { EmailService, createEmailService } from './email';
export { 
  userDataGenerator, 
  generateLoginName, 
  generateEmailBaseNames, 
  generateTestUserData,
  generateTrnData 
} from './data/user-generator';
