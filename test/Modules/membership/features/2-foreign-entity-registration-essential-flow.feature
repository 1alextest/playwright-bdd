@happy-path @foreign @registration
Feature: Membership: Entity Registration (Foreign Entity)

  As a Foreign Entity Applying for Membership
  I want to perform the complete registration process as a data custodian and a data consumers
  So that I can validate the registration process works as expected.

  @foreign-entity @company
  Scenario Outline: Complete membership registration as a Foreign entity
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
#Membership Type:
      | Membership Type                         | <MembershipType>                          |
#Registered Data Controller:
      | Registered Data Controller Certificate  | <RDCCert>                                 |
      | Certificate Expiry Date                 | <CertExpiryDate>                          |
#Primary Place of Business (Primary Business Address):
      | Primary Country                         | <PrimaryCountry>           |
      | Primary State/Outlying Area/District    | <PrimaryState>             |
      | Primary Street Number                   | <PrimaryStreetNumber>      |
      | Primary Street Name                     | <PrimaryStreetName>        |
      | Primary Apartment/Suite/Location Name   | <PrimaryApartmentSuite>    |
      | Primary City/Town                       | <PrimaryCityTown>          |
      | Primary Postal/Zip Code                 | <PrimaryZipCode>           |
      | Primary PO Box Number                   | <PrimaryPOBox>             |
      | Primary Post Office/Postal Region       | <PrimaryPostOffice>        |
#Same as Primary checkbox (false for foreign entities to enable mailing address):
      | Same as Primary Place of Business Member Details       | <SameAsPrimaryMailing>                                |
#Mailing Address (for foreign entities):
 #     | Mailing Country                         | <MailingCountry>                   |
 #     | Mailing State/Outlying Area/District    | <MailingState>                     |
 #     | Mailing Street Number                   | <MailingStreetNumber>              |
 #     | Mailing Street Name                     | <MailingStreetName>                |
 #     | Mailing Apartment/Suite/Location Name   | <MailingApartmentSuite>            |
 #     | Mailing City/Town                       | <MailingCityTown>                  |
 #     | Mailing Postal/Zip Code                 | <MailingZipCode>                   |
 #     | Mailing PO Box Number                   | <MailingPOBox>                     |
 #     | Mailing Post Office/Postal Region       | <MailingPostOffice>                |

    And I click the Next button on the Member Details form

    Then I should see the Company Registration form
    When I fill in the Company Registration form with:
      | Field                                                  | Value                                     |
      | Company Registration Number                            | <CompanyRegNumber>                        |
      | Date of Incorporation                                  | <DateofIncorporation>                     |
      | Name of Registration Authority                         | <RegistrationAuthority>             |
      | Website of Registration Authority                      | <RegistrationWebsite>          |
      | State/Outlying area/District of Incorporation          | <StateofIncorporation>                    |
#Registrar Address:
      | Country                                                | <RegistrarCountry>                 |
      | Region/State/Province                                  | <RegistrarRegion>      |
      | Street Number                                          | <RegistrarStreetNumber>            |
      | Street Name                                            | <RegistrarStreetName>              |
      | Apartment/Suite/Location Name                          | <RegistrarApartmentSuite>          |
      | City/Town                                              | <RegistrarCityTown>                |
      | Postal/Zip Code                                        | <RegistrarZipCode>                 |
      | PO Box Number                                          | <RegistrarPOBox>                   |
      | Post Office/Postal Region                              | <RegistrarPostOffice>              |

    And I click the Next button on the Company Registration form

    Then I should see the primary contact form
    When I fill in the Primary Contact form with:
      | Field               | Value                                 |
      | Last Name           | <ContactLastName>                     |
      | First Name          | <ContactFirstName>                    |
      | Middle Name         | <ContactMiddleName>                   |
      | Email Address       | <ContactEmail>                        |
      | Mobile Phone        | <ContactMobilePhone>                  |
      | Office Phone        | <ContactOfficePhone>                  |
      | Capacity/Job Title  | <ContactJobTitle>             |
#Proof of identity:
      | ID Document         | <ContactIDDocument>                   |
      | Country of Issue    | <ContactCountryofIssue>               |
      | ID Number           | <ContactIDNumber>                     |
      | Expiry Date         | <ContactExpiryDate>                   |
#Address (Same as Primary checkbox - false for foreign entities to enable address fields):
 #     | Same as Primary Place of Business Primary Contact      | <SameAsPrimaryContact>                               |
 #     | Country                       | <ContactCountry>               |
 #     | Region/State/Province         | <ContactRegion>   |
 #     | Street Number                 | <ContactStreetNumber>          |
 #     | Street Name                   | <ContactStreetName>            |
 #     | Apartment/Suite/Location Name | <ContactApartmentSuite>        |
 #     | City/Town                     | <ContactCityTown>              |
 #     | Postal/Zip Code               | <ContactPostalCode>            |
 #     | PO Box Number                 | <ContactPOBox>                 |
 #     | Post Office/Postal Region     | <ContactPostOffice>            |

    And I click the Next button on the primary contact page

    Then I should see the Local Representative form
    When I fill in the Local Representative form with:
      | Field                 | Value                                        |
      | Last Name             | <LocalRepLastName>                           |
      | First Name            | <LocalRepFirstName>                          |
      | Middle Name           | <LocalRepMiddleName>                         |
      | Email Address         | <LocalRepEmail>                              |
      | Mobile Phone          | <LocalRepMobilePhone>                        |
      | Office Phone          | <LocalRepOfficePhone>                        |
      | Capacity/Job Title    | <LocalRepCapacityJobTitle>                   |
#Proof of identity:
      | ID Document           | <LocalRepIDType>                             |
      | ID Number             | <LocalRepIDNumber>                           |
      | Expiry Date           | <LocalRepIDExpiry>                           |
      | Country of Issue      | <LocalRepIDCountry>                          |
#Address:
      | Country               | <LocalRepAddressCountry>                     |
      | Parish                | <LocalRepRegion>                             |
      | Street Number         | <LocalRepStreetNumber>                       |
      | Street Name           | <LocalRepStreetName>                         |
      | Apartment/Suite       | <LocalRepSuite>                              |
      | City/Town             | <LocalRepCity>                               |
      | Postal/Zip Code       | <LocalRepPostalCode>                         |
      | PO Box Number         | <LocalRepPOBox>                              |
      | Post Office/Region    | <LocalRepPostOffice>                         |

    And I click the Next button on the Local Representative form

    Then I should see the company representative form
    When I fill in the Company Representative form with:
      | Field                            | Value                                        |
      | Last Name                        | <CompanyRepLastName>                         |
      | First Name                       | <CompanyRepFirstName>                        |
      | Middle Name                      | <CompanyRepMiddleName>                       |
      | Email Address                    | <CompanyRepEmail>                            |
      | Mobile Phone                     | <CompanyRepMobilePhone>                      |
      | Office Phone                     | <CompanyRepOfficePhone>                      |
      | Capacity/Job Title               | <CompanyRepJobTitle>                         |
      #Proof of identity:
      | ID Document                      | <CompanyRepIDType>                           |
      | ID Number                        | <CompanyRepIDNumber>                         |
      | Expiry Date                      | <CompanyRepIDExpiry>                         |
      | Country of Issue                 | <CompanyRepIDCountry>                        |
      #Same as Primary checkbox (false for foreign entities to enable address fields):
      | Same as Primary Place of Company Representative          | <SameAsPrimaryCompanyRep>                        |
      #Address:
 #     | Country                          | <CompanyRepCountry>                         |
 #     | Region/State/Province            | <CompanyRepRegion>                          |
 #     | Street Number                    | <CompanyRepStreetNumber>                    |
 #     | Street Name                      | <CompanyRepStreetName>                      |
 #     | Apartment/Suite/Location Name    | <CompanyRepSuite>                           |
 #     | City/Town                        | <CompanyRepCity>                            |
 #     | Postal/Zip Code                  | <CompanyRepPostalCode>                      |
 #     | PO Box Number                    | <CompanyRepPOBox>                           |
 #     | Post Office/Region               | <CompanyRepPostOffice>                      |

    And I click the Next button on the company representative page

    Then I should see the user accounts form
    When I fill in the first user account details with:
      | Field                          | Value                   |
      | First Name                     | <User1FirstName>        |
      | Last Name                      | <User1LastName>         |
      | Login Name                     | <User1LoginName>        |
      | Email Address                  | <User1Email>            |
      | Description                    | User 1 Description      |
    And I fill in the second user account details with:
      | Field                          | Value                   |
      | First Name                     | <User2FirstName>        |
      | Last Name                      | <User2LastName>         |
      | Login Name                     | <User2LoginName>        |
      | Email Address                  | <User2Email>            |
      | Description                    | User 2 Description      |

  #  And I add user account #3 with:
  #    | Field                          | Value                   |
  #    | First Name                     | <User3FirstName>        |
  #    | Last Name                      | <User3LastName>         |
  #    | Login Name                     | <User3LoginName>        |
  #    | Email Address                  | <User3Email>            |
  #    | Description                    | User 3 Description      |

  #  And I add user account #4 with:
  #    | Field                          | Value                   |
  #    | First Name                     | <User4FirstName>        |
  #    | Last Name                      | <User4LastName>         |
  #    | Login Name                     | <User4LoginName>        |
  #    | Email Address                  | <User4Email>            |
  #    | Description                    | User 4 Description      |

  #  And I add user account #5 with:
  #    | Field                          | Value                   |
  #    | First Name                     | <User5FirstName>        |
  #    | Last Name                      | <User5LastName>         |
  #    | Login Name                     | <User5LoginName>        |
  #    | Email Address                  | <User5Email>            |
  #    | Description                    | User 5 Description      |

    And I click the Next button on the user account details page

    Then I should see the data protection information form
    When I select "No we do not"
  #  And I fill in the external data protection office details with:
  #    | Full Name      | <ExternalDPOFullName> |
  #    | TRN            | <ExternalDPOTRN>      |
  #    | Branch         | <ExternalDPOBranch>   |
  #    | Email Address  | <ExternalDPOEmail>    |
  #    | Phone Number   | <ExternalDPOPhone>    |
  And I click the Next button on the data protection information page
  

    Then I should see the review and submit page
    When I check the certification checkbox
    And I click the Submit button

    Then I should see a membership request submitted page titled "Membership Request Submitted"
    And I should see a confirmation message containing "Your request JDXP membership has been received. The reference number for your submission is presented below."
    Then I should see a reference number displayed
    And I should receive an email with my reference number
    And the email reference number should match the displayed reference number
    Then the status of the request should be "SUBMITTED"

    Examples:
      | CountryOfRegistration | CompanyTRN | BranchNumber | OrgName | AbbrName | OrgType | Classification | OfficePhone | OfficePhone2 | CompanyEmail | MembershipType | RDCCert | CertExpiryDate | PrimaryCountry | PrimaryState | PrimaryStreetNumber | PrimaryStreetName | PrimaryApartmentSuite | PrimaryCityTown | PrimaryZipCode | PrimaryPOBox | PrimaryPostOffice | SameAsPrimaryMailing | CompanyRegNumber | DateofIncorporation | RegistrationAuthority | RegistrationWebsite | StateofIncorporation | RegistrarCountry | RegistrarRegion | RegistrarStreetNumber | RegistrarStreetName | RegistrarApartmentSuite | RegistrarCityTown | RegistrarZipCode | RegistrarPOBox | RegistrarPostOffice | ContactLastName | ContactFirstName | ContactMiddleName | ContactEmail | ContactMobilePhone | ContactOfficePhone | ContactJobTitle | ContactIDDocument | ContactIDNumber | ContactExpiryDate | ContactCountryofIssue | LocalRepLastName | LocalRepFirstName | LocalRepMiddleName | LocalRepEmail | LocalRepMobilePhone | LocalRepOfficePhone | LocalRepCapacityJobTitle | LocalRepIDType | LocalRepIDNumber | LocalRepIDExpiry | LocalRepIDCountry | LocalRepAddressCountry | LocalRepRegion | LocalRepStreetNumber | LocalRepStreetName | LocalRepSuite | LocalRepCity | LocalRepPostalCode | LocalRepPOBox | LocalRepPostOffice | CompanyRepLastName | CompanyRepFirstName | CompanyRepMiddleName | CompanyRepEmail | CompanyRepMobilePhone | CompanyRepOfficePhone | CompanyRepJobTitle | CompanyRepIDType | CompanyRepIDNumber | CompanyRepIDExpiry | CompanyRepIDCountry | SameAsPrimaryCompanyRep | User1FirstName | User1LastName | User1LoginName | User1Email | User2FirstName | User2LastName | User2LoginName | User2Email |

# Canadian Data Custodian - Essential Flow (No DPO, Minimal Users, No Optional Addresses)
| 40: CAN | 000065714 | 50 | Canadian Tech Corp | CT0050 | 1: COM | 2: PRI | 14165551234 | 14165551235 | [@Unique-email] | 0: DCA | 456789 | 2030-06-30 | 40: CAN | 6: ON | 123 | Bay Street | Suite 400 | Toronto | M5H2Y4 | | Toronto | true | 98765 | 2019-03-15 | Corporations Canada | canada.ca | 6: ON | 40: CAN | 6: ON | 789 | Queen Street | Floor 5 | Toronto | M5V3A8 | | Toronto | Wilson | Sarah | Jane | [@Unique-email] | 14165552345 | 14165552346 | Director | 2: DL | D123456789 | 2028-12-31 | 40: CAN | Thompson | Michael | David | [@Unique-email] | 14165553456 | 14165553457 | Manager | 2: DL | D987654321 | 2029-06-30 | 40: CAN | 40: JAM | 5: 02 | 321 | Front Street | Suite 100 | Kingston | 12345 | | Kingston | Davis | Jennifer | Marie | [@Unique-email] | 14165554567 | 14165554568 | VP Operations | 2: DL | D456789123 | 2030-03-31 | 40: CAN | true | Admin1 | User1 | CAN1_123456 | [@Unique-email] | Admin2 | User2 | CAN2_123456 | [@Unique-email] |
