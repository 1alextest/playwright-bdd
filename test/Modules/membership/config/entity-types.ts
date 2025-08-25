/**
 * Entity type definitions and helper functions for membership registration
 */

export type EntityType = "local" | "foreign";

export interface ScenarioContext {
  scenario: {
    tags: Array<{ name: string }>;
  };
}

/**
 * Determines entity type based on scenario tags
 * @param context - Cucumber scenario context
 * @returns EntityType - 'local' or 'foreign'
 */
export function getEntityType(context: ScenarioContext): EntityType {
  const tags = context.scenario.tags.map((tag) => tag.name);
  return tags.includes("@foreign-entity") ? "foreign" : "local";
}

/**
 * Get entity type from test tags (for Playwright BDD)
 * @param tags - Array of test tags
 * @returns EntityType - 'local' or 'foreign'
 */
export function getEntityTypeFromTags(tags: string[]): EntityType {
  return tags.includes("@foreign-entity") ? "foreign" : "local";
}

/**
 * Entity type configuration for different flows
 */
export const ENTITY_CONFIG = {
  local: {
    requiredPages: [
      "membership-agreement",
      "member-details",
      "primary-contact",
      "company-representative",
      "user-accounts",
      "data-protection",
      "review-submit",
    ],
    skipPages: ["company-registration", "local-representative"],
  },
  foreign: {
    requiredPages: [
      "membership-agreement",
      "member-details",
      "company-registration",
      "primary-contact",
      "local-representative",
      "company-representative",
      "user-accounts",
      "data-protection",
      "review-submit",
    ],
    skipPages: [],
  },
} as const;
