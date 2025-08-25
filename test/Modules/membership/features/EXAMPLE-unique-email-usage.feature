@happy-path @foreign @registration
Feature: EXAMPLE - Unique Email and UUID System Usage

  This is an example showing how to use the new [@Unique-email] tag system
  and UUID-based naming for login names and abbreviated names.

  @foreign-entity @company
  Scenario Outline: Example usage of unique email system
    Given I am on the JDXP homepage
    When I click on "Become a Member" button on the Homepage
    Then I should see the membership agreement page
    When I accept the membership agreement
    And I choose "<CountryOfRegistration>" as the Country of company registration
    And I click the Next button on the membership agreement page

    Then I should see the Member Details form
    When I fill in the Member Details form with:
      | Field                                   | Value                                     |
      | Company TRN                             | <CompanyTRN>                              |
      | Branch Number                           | <BranchNumber>                            |
      | Full Name of Organization or Company    | <OrgName>                                 |
      | Abbreviated or Shortened Company Name   | <AbbrName>                                |
      | Organization Type                       | <OrgType>                                 |
      | Classification                          | <Classification>                          |
      | Office Phone                            | <OfficePhone>                             |
      | Office Phone #2                         | <OfficePhone2>                            |
      | Company Email                           | <CompanyEmail>                            |
      | Membership Type                         | <MembershipType>                          |
      | Registered Data Controller Certificate  | <RDCCert>                                 |
      | Certificate Expiry Date                 | <CertExpiryDate>                          |

    # Continue with other form sections...
    
    When I fill in the first user account details with:
      | Field                          | Value                   |
      | First Name                     | <User1FirstName>        |
      | Last Name                      | <User1LastName>         |
      | Login Name                     | <User1LoginName>        |
      | Email Address                  | <User1Email>            |
      | Description                    | User 1 Description      |

    Examples:
      # EXAMPLE DATA SHOWING NEW SYSTEM USAGE
      | CountryOfRegistration | CompanyTRN | BranchNumber | OrgName | AbbrName | OrgType | Classification | OfficePhone | OfficePhone2 | CompanyEmail | MembershipType | RDCCert | CertExpiryDate | User1FirstName | User1LastName | User1LoginName | User1Email |
      
      # EXAMPLE 1: Using [@Unique-email] tags for automatic unique email generation
      | 235: USA | 000065714 | 85 | Global Tech Solutions | GTS[@Unique-abbrev] | 1: COM | 1: GOV | 18764696830 | 18764696830 | company[@Unique-email] | 0: DCA | | | John | Smith | A1-UUID | admin[@Unique-email] |
      
      # EXAMPLE 2: Multiple unique emails in same test
      | 235: USA | 000065714 | 102 | Innovative Systems | INN[@Unique-abbrev] | 1: COM | 1: GOV | 18764696830 | 18764696830 | contact[@Unique-email] | 1: DSA | | | Jane | Doe | A2-UUID | user[@Unique-email] |

# =============================================================================
# HOW THE NEW SYSTEM WORKS:
# =============================================================================

# 1. [@Unique-email] TAG:
#    - company[@Unique-email] becomes: company.ABC12345@mailslurp.biz
#    - admin[@Unique-email] becomes: admin.ABC12345@mailslurp.biz
#    - Each [@Unique-email] generates a unique email for that test run
#    - Same tag in same test reuses the same email (cached)

# 2. UUID-BASED LOGIN NAMES:
#    - A1-UUID becomes: A1-ABC12345
#    - A2-UUID becomes: A2-ABC12345
#    - A3-UUID becomes: A3-ABC12345
#    - All use the same UUID for the test run

# 3. UNIQUE ABBREVIATED NAMES:
#    - GTS[@Unique-abbrev] becomes: GTSABC12 (first 3 chars + UUID)
#    - INN[@Unique-abbrev] becomes: INNABC12
#    - Ensures abbreviated names are unique per test run

# 4. ONE UUID PER TEST RUN:
#    - Each test scenario gets ONE UUID (e.g., ABC12345)
#    - All unique elements in that test use the same UUID
#    - Different test runs get different UUIDs

# =============================================================================
# BENEFITS:
# =============================================================================

# ✅ UNIQUE EMAILS: No more validation conflicts
# ✅ UNIQUE LOGINS: No more duplicate login name errors  
# ✅ UNIQUE ABBREVIATED NAMES: No more company name conflicts
# ✅ CONSISTENT NAMING: All elements use same UUID per test
# ✅ FLEXIBLE TAGGING: Use [@Unique-email] anywhere you need unique emails
# ✅ AUTOMATIC GENERATION: No manual email management needed

# =============================================================================
# USAGE PATTERNS:
# =============================================================================

# PATTERN 1: Simple unique email
# | Email Address | user[@Unique-email] |
# Result: user.ABC12345@mailslurp.biz

# PATTERN 2: Descriptive unique email  
# | Company Email | company.contact[@Unique-email] |
# Result: company.contact.ABC12345@mailslurp.biz

# PATTERN 3: UUID-based login names
# | Login Name | A1-UUID |
# Result: A1-ABC12345

# PATTERN 4: Unique abbreviated names
# | Abbreviated Name | COMP[@Unique-abbrev] |
# Result: COMABC12

# =============================================================================
# MIGRATION FROM OLD SYSTEM:
# =============================================================================

# OLD WAY (hardcoded emails):
# | Email Address | john.smith1011@test.com |
# PROBLEM: Causes validation conflicts

# NEW WAY (unique email tags):
# | Email Address | john.smith[@Unique-email] |
# RESULT: john.smith.ABC12345@mailslurp.biz (always unique)

# OLD WAY (hardcoded login):
# | Login Name | USR1083_123456 |
# PROBLEM: Causes duplicate login errors

# NEW WAY (UUID-based login):
# | Login Name | A1-UUID |
# RESULT: A1-ABC12345 (always unique)
