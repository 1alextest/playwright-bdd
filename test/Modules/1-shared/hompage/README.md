# Shared Homepage Steps

This directory contains shared step definitions for homepage navigation that can be reused across all modules.

## Purpose

These steps follow the DRY (Don't Repeat Yourself) principle by providing common navigation functionality that doesn't belong to any specific module. They use **destination-specific naming** to clearly indicate where each navigation step leads.

## Available Steps

### Homepage Navigation
- `Given I am on the JDXP homepage`
- `When I navigate back to the homepage`

### Destination-Specific Navigation Steps
- `When I navigate to the Membership Request form`
- `When I navigate to the Login page`
- `When I navigate to the Third-Party Accreditation form`
- `When I navigate to the Account Management page`
- `When I navigate to the Support page`
- `When I navigate to the Documentation page`

### Homepage Verification Steps
- `Then I should see the JDXP homepage`
- `Then I should see the Membership Request option`
- `Then I should see the Login option`
- `Then I should see the Third-Party Accreditation option`

### Generic Fallback Steps (for flexibility)
- `When I click on {string} button on the Homepage`
- `Then I should be redirected to the {string} page`

## Usage in Modules

To use these shared steps in any module, add the following to your module's `playwright.config.ts`:

```typescript
const testDir = defineBddConfig({
  paths: ['./features/*.feature'],
  require: [
    './steps/*.steps.ts',
    './fixtures/your-module.fixtures.ts',
    '../1-shared/hompage/homepage-steps.ts'  // Include shared homepage steps
  ],
});
```

## Example Feature File Usage

### Destination-Specific Approach (Recommended)
```gherkin
@membership @foreign-entity
Feature: Membership Registration

  Scenario: Start membership process
    Given I am on the JDXP homepage
    When I navigate to the Membership Request form
    Then I should see the membership agreement page
    # ... rest of your scenario
```

### Multiple Navigation Examples
```gherkin
@login
Feature: User Authentication

  Scenario: User login flow
    Given I am on the JDXP homepage
    When I navigate to the Login page
    Then I should see the login form

@third-party-accreditation
Feature: Accreditation Application

  Scenario: Start accreditation process
    Given I am on the JDXP homepage
    When I navigate to the Third-Party Accreditation form
    Then I should see the accreditation agreement page
```

## Modules Using These Steps

- ✅ **membership** - Configured and ready
- 🔄 **third-party-accreditation** - To be configured when created
- 🔄 **other-modules** - To be configured as needed

## Maintenance

When adding new common homepage functionality:
1. Add the step definition to `homepage-steps.ts`
2. Update this README with the new step
3. Ensure all modules that need it have the import in their config
