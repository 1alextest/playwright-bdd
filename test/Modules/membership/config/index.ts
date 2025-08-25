/**
 * Membership Configuration Index
 * Central export and integration point for all membership configuration
 * 
 * EXPORTS:
 * ========
 * - Entity type definitions and helper functions
 * - Unified locator access function
 * - Entity configuration and workflow definitions
 * - Type-safe locator interfaces
 * 
 * USAGE:
 * ======
 * import { getPageLocators, EntityType, ENTITY_CONFIG } from '../config';
 * 
 * const locators = getPageLocators('memberDetails', 'foreign');
 * const workflow = ENTITY_CONFIG.local.requiredPages;
 */

// Re-export entity types and functions
export type { EntityType } from './entity-types';
export { 
  getEntityType, 
  getEntityTypeFromTags, 
  ENTITY_CONFIG 
} from './entity-types';

// Import entity-specific locators
import { LOCAL_ENTITY_LOCATORS } from './local-entity.locators';
import { FOREIGN_ENTITY_LOCATORS } from './foreign-entity.locators';
import type { EntityType } from './entity-types';

// Type definitions for locators
export interface PageLocators {
  [key: string]: string;
}

export interface EntityLocatorConfig {
  [pageName: string]: PageLocators;
}

/**
 * Unified function to get page locators based on entity type
 * This is the main integration point between entity types and locators
 * 
 * @param pageName - Name of the page (e.g., 'memberDetails', 'primaryContact')
 * @param entityType - Entity type ('local' or 'foreign')
 * @returns PageLocators object with all locators for that page and entity type
 * 
 * @example
 * // Get member details locators for foreign entity
 * const locators = getPageLocators('memberDetails', 'foreign');
 * await page.fill(locators.companyTRN, '123456789');
 * 
 * @example
 * // Get primary contact locators for local entity
 * const locators = getPageLocators('primaryContact', 'local');
 * await page.fill(locators.firstName, 'John');
 */
export function getPageLocators(
  pageName: string, 
  entityType: EntityType
): PageLocators {
  // Select the appropriate locator configuration based on entity type
  const locatorConfig = entityType === 'local' 
    ? LOCAL_ENTITY_LOCATORS 
    : FOREIGN_ENTITY_LOCATORS;
  
  // Get the specific page locators
  const pageLocators = locatorConfig[pageName as keyof typeof locatorConfig];
  
  if (!pageLocators) {
    throw new Error(
      `Page locators not found for: ${pageName} (entity: ${entityType}). ` +
      `Available pages: ${Object.keys(locatorConfig).join(', ')}`
    );
  }
  
  return pageLocators as PageLocators;
}

/**
 * Get all available page names for a specific entity type
 * Useful for validation and debugging
 * 
 * @param entityType - Entity type ('local' or 'foreign')
 * @returns Array of available page names for that entity type
 */
export function getAvailablePages(entityType: EntityType): string[] {
  const locatorConfig = entityType === 'local' 
    ? LOCAL_ENTITY_LOCATORS 
    : FOREIGN_ENTITY_LOCATORS;
    
  return Object.keys(locatorConfig);
}

/**
 * Validate if a page exists for a specific entity type
 * 
 * @param pageName - Name of the page to check
 * @param entityType - Entity type ('local' or 'foreign')
 * @returns boolean indicating if the page exists for that entity type
 */
export function isPageAvailable(pageName: string, entityType: EntityType): boolean {
  const availablePages = getAvailablePages(entityType);
  return availablePages.includes(pageName);
}

/**
 * Get entity-specific workflow information
 * Combines ENTITY_CONFIG with actual available pages
 * 
 * @param entityType - Entity type ('local' or 'foreign')
 * @returns Object with workflow information and available pages
 */
export function getEntityWorkflow(entityType: EntityType) {
  const config = ENTITY_CONFIG[entityType];
  const availablePages = getAvailablePages(entityType);
  
  return {
    entityType,
    requiredPages: config.requiredPages,
    skipPages: config.skipPages,
    availablePages,
    totalPages: availablePages.length
  };
}

// Re-export locator constants for direct access if needed
export { LOCAL_ENTITY_LOCATORS } from './local-entity.locators';
export { FOREIGN_ENTITY_LOCATORS } from './foreign-entity.locators';
