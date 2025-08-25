@happy-path @local @registration
Feature: Membership: Entity Registration (Local Entity)

  As a Local Entity Applying for Membership
  I want to perform the complete registration process as a data custodian and a data consumer
  So that I can validate the registration process works as expected for local entities.

  @local-entity @company
  Scenario Outline: Complete membership registration as a Local entity
    Given I am on the JDXP homepage
    When I navigate to the Membership Request form
    Then I should see the membership agreement page
    When I accept the membership agreement
    And I choose "<CountryOfRegistration>" as the Country of company registration
    And I click the Next button on the membership agreement page

    Then I should see the Member Details form
    When I fill in the Member Details form with:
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
      | Primary Country                         | <PrimaryBusinessAddressCountry>           |
      | Primary State/Outlying Area/District    | <PrimaryBusinessAddressState>             |
      | Primary Street Number                   | <PrimaryBusinessAddressStreetNumber>      |
      | Primary Street Name                     | <PrimaryBusinessAddressStreetName>        |
      | Primary Apartment/Suite/Location Name   | <PrimaryBusinessAddressApartmentSuite>    |
      | Primary City/Town                       | <PrimaryBusinessAddressCityTown>          |
      | Primary Postal/Zip Code                 | <PrimaryBusinessAddressZipCode>           |
      | Primary PO Box Number                   | <PrimaryBusinessAddressPOBox>             |
      | Primary Post Office/Postal Region       | <PrimaryBusinessAddressPostOffice>        |
      | Same as Primary Place of Business       | <SameAsPrimary>                           |
      | Mailing Country                         | <MailingAddressCountry>                   |
      | Mailing State/Outlying Area/District    | <MailingAddressState>                     |
      | Mailing Street Number                   | <MailingAddressStreetNumber>              |
      | Mailing Street Name                     | <MailingAddressStreetName>                |
      | Mailing Apartment/Suite/Location Name   | <MailingAddressApartmentSuite>            |
      | Mailing City/Town                       | <MailingAddressCityTown>                  |
      | Mailing Postal/Zip Code                 | <MailingAddressZipCode>                   |
      | Mailing PO Box Number                   | <MailingAddressPOBox>                     |
      | Mailing Post Office/Postal Region       | <MailingAddressPostOffice>                |

    And I click the Next button on the Member Details form


    Then I should see the Primary Contact form
    When I fill in the Primary Contact form with:
      | Last Name           | <PrimaryContactLastName>                     |
      | First Name          | <PrimaryContactFirstName>                    |
      | Middle Name         | <PrimaryContactMiddleName>                   |
      | Email Address       | <PrimaryContactEmail>                        |
      | Mobile Phone        | <PrimaryContactMobilePhone>                  |
      | Office Phone        | <PrimaryContactOfficePhone>                  |
      | Capacity/Job Title  | <PrimaryContactCapacityJobTitle>             |
      | ID Document         | <PrimaryContactIDDocument>                   |
      | Country of Issue    | <PrimaryContactCountryofIssue>               |
      | ID Number           | <PrimaryContactIDNumber>                     |
      | Expiry Date         | <PrimaryContactExpiryDate>                   |
      | Same as Primary Place of Business | false                              |
      | Country                       | <PrimaryContactAddressCountry>               |
      | Region/State/Province         | <PrimaryContactAddressRegionStateProvince>   |
      | Street Number                 | <PrimaryContactAddressStreetNumber>          |
      | Street Name                   | <PrimaryContactAddressStreetName>            |
      | Apartment/Suite/Location Name | <PrimaryContactAddressApartmentSuite>        |
      | City/Town                     | <PrimaryContactAddressCityTown>              |
      | Postal/Zip Code               | <PrimaryContactAddressPostalCode>            |
      | PO Box Number                 | <PrimaryContactAddressPOBox>                 |
      | Post Office/Postal Region     | <PrimaryContactAddressPostOffice>            |

    And I click the Next button on the Primary Contact form

    Then I should see the Company Representative form
    When I fill in the Company Representative form with:
      | Last Name                        | <CompanyRepLastName>                         |
      | First Name                       | <CompanyRepFirstName>                        |
      | Middle Name                      | <CompanyRepMiddleName>                       |
      | Email Address                    | <CompanyRepEmail>                            |
      | Mobile Phone                     | <CompanyRepMobilePhone>                      |
      | Office Phone                     | <CompanyRepOfficePhone>                      |
      | Job Title                        | <CompanyRepJobTitle>                         |
      | ID Document                      | <CompanyRepIDType>                           |
      | ID Number                        | <CompanyRepIDNumber>                         |
      | Expiry Date                      | <CompanyRepIDExpiry>                         |
      | Country of Issue                 | <CompanyRepIDCountry>                        |
      | Country                          | <CompanyRepCountry>                         |
      | Region/State/Province            | <CompanyRepRegion>                          |
      | Street Number                    | <CompanyRepStreetNumber>                    |
      | Street Name                      | <CompanyRepStreetName>                      |
      | Apartment/Suite/Location Name    | <CompanyRepSuite>                           |
      | City/Town                        | <CompanyRepCity>                            |
      | Postal/Zip Code                  | <CompanyRepPostalCode>                      |
      | PO Box Number                    | <CompanyRepPOBox>                           |
      | Post Office/Region               | <CompanyRepPostOffice>                      |

    And I click the Next button on the Company Representative form

    Then I should see the User Accounts form
    When I create multiple user accounts:
      | Last Name | First Name | Middle Name | Email            | Mobile Phone | Role    | ID Document | ID Number |
      | <User1LastName> | <User1FirstName> |           | <User1Email>     | 18764696830  | Admin   | PPT         | A1234567  |
      | <User2LastName> | <User2FirstName> |           | <User2Email>     | 18764696830  | User    | PPT         | A1234568  |
      | <User3LastName> | <User3FirstName> |           | <User3Email>     | 18764696830  | User    | PPT         | A1234569  |

    And I click the Next button on the User Accounts form

    Then I should see the Data Protection form
    When I fill in the Data Protection form with:
      | Membership Type           | Data Consumer and Custodian |
      | Data Protection Officer   | Jane Foster                 |
      | DPO Email                | jane.foster@test.com        |
      | DPO Phone                | 18764696830                 |
    And I accept all data protection terms
    And I click the Next button on the Data Protection form

    Then I should see the Review & Submit page
    When I complete the review and submit

    Then I should see the submission confirmation

    Examples:
      | CountryOfRegistration | CompanyTRN | BranchNumber | OrgName           | AbbrName | OrgType | Classification | OfficePhone | OfficePhone2 | CompanyEmail       | MembershipType | RDCCert | CertExpiryDate | PrimaryBusinessAddressCountry | PrimaryBusinessAddressState | PrimaryBusinessAddressStreetNumber | PrimaryBusinessAddressStreetName | PrimaryBusinessAddressApartmentSuite | PrimaryBusinessAddressCityTown | PrimaryBusinessAddressZipCode | PrimaryBusinessAddressPOBox | PrimaryBusinessAddressPostOffice | SameAsPrimary | MailingAddressCountry | MailingAddressState | MailingAddressStreetNumber | MailingAddressStreetName | MailingAddressApartmentSuite | MailingAddressCityTown | MailingAddressZipCode | MailingAddressPOBox | MailingAddressPostOffice | PrimaryContactLastName | PrimaryContactFirstName | PrimaryContactMiddleName | PrimaryContactEmail | PrimaryContactMobilePhone | PrimaryContactOfficePhone | PrimaryContactCapacityJobTitle | PrimaryContactIDDocument | PrimaryContactIDNumber | PrimaryContactExpiryDate | PrimaryContactCountryofIssue | PrimaryContactAddressCountry | PrimaryContactAddressRegionStateProvince | PrimaryContactAddressStreetNumber | PrimaryContactAddressStreetName | PrimaryContactAddressApartmentSuite | PrimaryContactAddressCityTown | PrimaryContactAddressPostalCode | PrimaryContactAddressPOBox | PrimaryContactAddressPostOffice | CompanyRepLastName | CompanyRepFirstName | CompanyRepMiddleName | CompanyRepEmail     | CompanyRepMobilePhone | CompanyRepOfficePhone | CompanyRepJobTitle | CompanyRepIDType | CompanyRepIDNumber | CompanyRepIDExpiry | CompanyRepIDCountry | CompanyRepCountry | CompanyRepRegion | CompanyRepStreetNumber | CompanyRepStreetName | CompanyRepSuite | CompanyRepCity | CompanyRepPostalCode | CompanyRepPOBox | CompanyRepPostOffice | User1FirstName | User1LastName | User1Email       | User2FirstName | User2LastName | User2Email                      | User3FirstName | User3LastName | User3Email |
      | 111: JAM              | 1234566789 | 1            | Jamaica Trendings | JT       | 1: COM  | 1: GOV         | 18764696830 | 18764696830  | test@example.com   | 0: DCA         | 123456  | 2025-07-10     | 111: JAM                      | 5: 02                       | 11                                 | Freedom Street                   | 11B                                  | Kingston                       | 00000                         | 000000                      | Kingston                         | false         | 111: JAM              | 5: 02               | 23                         | old hope Rd              | 58                           | Kingston               | 00000                 | 000000              | Kingston                 | Smith                  | John                    | Michael                  | john.smith@test.com | 18764696830               | 18764696830               | IT Manager                     | 0: PPT                   | A1234567               | 2030-07-17               | 111: JAM                     | 111: JAM                     | 5: 02                                    | 102                               | Rose Street                     | 9B                                 | Kingston                      | 00000                           | 000000                     | Kingston                        | Johnson            | Betty               | Samuels             | betty.johnson@test.com | 18764696830           | 18764696830           | Manager            | 0: PPT           | A1111111           | 2030-07-31         | 111: JAM            | 111: JAM          | 5: 02            | 23                     | old hope Rd          | 58              | Kingston       | 00000                | 000000          | Kingston             | Patrick        | Downey        | patrick@test.com | Bobby          | Bright        | bobby@test.com              | Alice          | Cooper        |            |



