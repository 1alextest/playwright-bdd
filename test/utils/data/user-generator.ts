/**
 * User Data Generator
 * Single source of truth for generating unique test data across all modules
 */

import { v4 as uuidv4 } from 'uuid';

export interface GeneratedUserData {
  loginName: string;
  emails: string[];
  timestamp: string;
  runId: string;
}

export class UserDataGenerator {
  private runId: string;
  
  constructor() {
    // Create a unique run ID for this test session
    this.runId = this.generateShortId();
    console.log(`🎯 UserDataGenerator initialized with run ID: ${this.runId}`);
  }

  /**
   * Generate a unique login name using UUID
   * @param prefix Optional prefix for the login name
   * @returns Clean UUID-based login name
   */
  generateLoginName(prefix?: string): string {
    const uuid = uuidv4().replace(/-/g, ''); // Remove hyphens
    const shortUuid = uuid.substring(0, 12); // Take first 12 characters
    
    const loginName = prefix ? `${prefix}_${shortUuid}` : shortUuid;
    console.log(`🔑 Generated login name: ${loginName}`);
    return loginName;
  }

  /**
   * Generate base names for emails (to be used with EmailService)
   * @param count Number of users to generate base names for
   * @returns Array of base names for email generation
   */
  generateEmailBaseNames(count: number = 5): string[] {
    const baseNames = [
      'john.smith',
      'betty.johnson', 
      'mike.wilson',
      'sarah.davis',
      'alex.brown',
      'lisa.taylor',
      'david.anderson',
      'emma.thomas'
    ];

    // Take the required number and add unique suffix
    const shortId = this.generateShortId();
    return baseNames
      .slice(0, count)
      .map(name => `${name}.${shortId}`);
  }

  /**
   * Generate complete user data for a test scenario
   * @param userCount Number of users to generate
   * @param loginPrefix Optional prefix for login names
   * @returns Complete user data set
   */
  generateTestUserData(userCount: number = 5, loginPrefix?: string): GeneratedUserData {
    const loginName = this.generateLoginName(loginPrefix);
    const emailBaseNames = this.generateEmailBaseNames(userCount);
    
    const userData: GeneratedUserData = {
      loginName,
      emails: emailBaseNames, // These will be converted to actual emails by EmailService
      timestamp: new Date().toISOString(),
      runId: this.runId
    };

    console.log(`👥 Generated test data for ${userCount} users:`);
    console.log(`   Login: ${userData.loginName}`);
    console.log(`   Email bases: ${userData.emails.join(', ')}`);
    
    return userData;
  }

  /**
   * Generate a short, readable ID
   * @param length Length of the ID (default: 6)
   * @returns Short alphanumeric ID
   */
  private generateShortId(length: number = 6): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Get the current run ID
   * @returns The run ID for this test session
   */
  getRunId(): string {
    return this.runId;
  }

  /**
   * Generate a timestamp-based suffix
   * @returns Timestamp suffix for uniqueness
   */
  generateTimestampSuffix(): string {
    return Date.now().toString().slice(-6); // Last 6 digits of timestamp
  }

  /**
   * Generate TRN with branch number (for membership tests)
   * @param baseTrn Base TRN number
   * @param startBranch Starting branch number
   * @returns Object with TRN and branch
   */
  generateTrnData(baseTrn: string = '000065714', startBranch: number = 50): { trn: string; branch: number } {
    // Generate a random branch number starting from the given start
    const branch = startBranch + Math.floor(Math.random() * 50); // Random branch within range
    
    console.log(`🏢 Generated TRN data: ${baseTrn}/${branch}`);
    return {
      trn: baseTrn,
      branch
    };
  }
}

// Singleton instance for consistent data generation across test run
export const userDataGenerator = new UserDataGenerator();

// Convenience functions
export const generateLoginName = (prefix?: string) => userDataGenerator.generateLoginName(prefix);
export const generateEmailBaseNames = (count?: number) => userDataGenerator.generateEmailBaseNames(count);
export const generateTestUserData = (userCount?: number, loginPrefix?: string) => 
  userDataGenerator.generateTestUserData(userCount, loginPrefix);
export const generateTrnData = (baseTrn?: string, startBranch?: number) => 
  userDataGenerator.generateTrnData(baseTrn, startBranch);
