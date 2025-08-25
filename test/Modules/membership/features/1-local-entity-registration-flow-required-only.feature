@happy-path @jamaica @registration
Feature: Membership: Entity Registration
  As an Local Entity Applying for Membership
  I want to perform the complete registration process as a data custodian and a data consumers
  So that I can validate the registration process works as expected

  @local-entity @government
  Scenario: Complete membership registration as a Local entity
    Given I am on the JDXP homepage
    When I click on "Become a Member" button on the Homepage
    Then I should see the membership agreement page
    When I accept the membership agreement
    And I choose "Jamaica" as the Country of company registration
    And I click the Next button on the membership agreement page
    Then I should see the company details form
    When I fill in the company details form with:
      | Field                                           | Value            |
      | Company TRN                                     | <TRN>            |
      | Branch Number                                   | <BranchNum>      |
      | Company Registration Number                     | 98912            |
      | Full Name of Organization or Company            | <OrgName>        |
      | Abbreviated or Shortened Company Name           | <AbbrName>       |
      | Organization Type                               | <OrgType>        |
      | Classification                                  | <ClassCat>       |
      | Office Phone                                    | 18764764663      |
      | Office Phone #2                                 | 18764764663      |
      | Company Email                                   | test@example.com |
      | Membership Type                                 | <MemType>        |
      # | Registered Data Controller Certificate          | [Unique]                           |
      #  | Certificate Expiry Date                         | 2027-06-30                 |
      | Country                                         | 111: JAM         |
      | Parish                                          | 2: 01            |
      | Street Number                                   | 10               |
      | Street Name                                     | Main Street      |
      | (Apt/House Number, Scheme Name) / Location Name | Suite 200        |
      | City/Town/Community                             | Kingston         |
      | PO Box Number                                   | 123456           |
      | Post Office/Postal Region                       | Central Kingston |
      | Same as Primary Place of Business               | true             |

    And I click the Next button on the company details page
    Then I should see the primary contact form
    When I fill in the Primary Contact form with:
      | Field                             | Value            |
      | Last Name                         | Smith            |
      | First Name                        | John             |
      | Middle Name                       | David            |
      | Email Address                     | test@example.com |
      | Mobile phone                      | 18764669001      |
      | Office Phone                      | 17681114141      |
      | Capacity/Job Title                | IT Manager       |
      | ID Document                       | 0: PPT           |
      | ID Number                         | A1234567         |
      | Expiry date                       | 2030-11-25       |
      | Country of Issue                  | 111: JAM         |
      | Same as Primary Place of Business | true             |
    And I click the Next button on the company details page
    Then I should see the company representative form
    When I fill in the Company Representative form with:
      | Field                             | Value             |
      | Last Name                         | Johnson           |
      | First Name                        | Maria             |
      | Middle Name                       | Elizabeth         |
      | Email Address                     | <CompanyRepEmail> |
      | Mobile phone                      | 18762224444       |
      | Office Phone                      | 18761234566       |
      | Capacity/Job Title                | DEV               |
      | ID Document                       | 0: PPT            |
      | ID Number                         | A1233457          |
      | Expiry date                       | 2027-06-30        |
      | Country of Issue                  | 111: JAM          |
      | Same as Primary Place of Business | true              |
    And I click the Next button on the company representative page
    Then I should see the user accounts form
    When I fill in the first user account details with:
      | Field         | Value              |
      | First name    | Alex               |
      | Last name     | Downer             |
      | Login name    | A1_${timestamp_id} |
      | Email Address | <firstAdminEmail>  |
      | Description   | Admin #1           |
    And I fill in the second user account details with:
      | Field         | Value              |
      | First name    | Alex               |
      | Last name     | Downer             |
      | Login name    | A2_${timestamp_id} |
      | Email Address | <secondAdminEmail> |
      | Description   | Admin #2           |
    And I click the Next button on the user account details page
    Then I should see the data protection information form
    When I select "We do not have a data protection officer in house"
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
      | TRN | BranchNum | OrgName | AbbrName | OrgType | ClassCat | MemType |
      #  | 000065714        |0        | ALBION SEVENTH DAY ADVENTIST CHURCH st james                     | ASDAC       | 4: PUB    | 1: GOV    | 0: DCA    |# | 000065714        |1        | ALBION SEVENTH DAY ADVENTIST CHURCH st james                     | ASDAC       | 4: PUB    | 1: GOV    | 0: DCA    |
      #  | 000065714        |2        | ALBION SEVENTH DAY ADVENTIST CHURCH st james                     | ASDAC       | 4: PUB    | 1: GOV    | 0: DCA    |
      #  | 000065714        |4        | ALBION SEVENTH DAY ADVENTIST CHURCH st james                     | ASDAC       | 4: PUB    | 1: GOV    | 0: DCA    |


      #  | 000065714        |5       | ALBION SEVENTH DAY ADVENTIST CHURCH st james                     | ASDAC       | 4: PUB    | 1: GOV    | 0: DCA    |
      | 000065714 | 6 | ALBION SEVENTH DAY ADVENTIST CHURCH st james | ASDAC | 4: PUB | 1: GOV | 0: DCA |
      | 000065714 | 7 | ALBION SEVENTH DAY ADVENTIST CHURCH st james | ASDAC | 4: PUB | 1: GOV | 0: DCA |
      | 000065714 | 8 | ALBION SEVENTH DAY ADVENTIST CHURCH st james | ASDAC | 4: PUB | 1: GOV | 0: DCA |


      | 000065714 | 9  | ALBION SEVENTH DAY ADVENTIST CHURCH st james | ASDAC | 4: PUB | 1: GOV | 0: DCA |
      | 000065714 | 10 | ALBION SEVENTH DAY ADVENTIST CHURCH st james | ASDAC | 4: PUB | 1: GOV | 0: DCA |
      | 000065714 | 11 | ALBION SEVENTH DAY ADVENTIST CHURCH st james | ASDAC | 4: PUB | 1: GOV | 0: DCA |
      | 000065714 | 12 | ALBION SEVENTH DAY ADVENTIST CHURCH st james | ASDAC | 4: PUB | 1: GOV | 0: DCA |




#  | 000000523        | 1         | JAMAICA BISCUIT CO                                               | JBCO        | 4: PUB    | 1: GOV    | 0: DCA    |
#  | 000000744        | 3         | Sugar and Spice                                                  | SS          | 4: PUB    | 1: GOV    | 0: DCA    |


#  | 000000680        | 2         | JOHNSON & JOHNSON (JA.) LTD.                                     | JJJL        | 4: PUB    | 1: GOV    | 0: DCA    |
#  | 000000485        | 2         | SMITH'S ENTERPRISES LTD.                                         | SELL        | 4: PUB    | 1: GOV    | 0: DCA    |


# | 000000752        | 2         | CHIN'S RADIO SALES & SERVICE LTD.                                | CRSLL       | 4: PUB    | 1: GOV    | 0: DCA    |
# | 003122255        | 2         | BROGAD  GOVERNMENT CHARITY Jamaica                               | BGCJ        | 4: PUB    | 1: GOV    | 0: DCA    |
# | 002139766        | 2         | GOVERNMENT LABS Jamaica- kingstion                               | GLj         | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000000779        | 2         | ROZANNE SILK & SATIN UNIFORM CENTRE                               | RSSUCT      | 4: PUB    | 1: GOV    | 0: DCA    |#| 000039241        | 3         | AGRI-CHEMICALS FARM & GARDEN STORE                                 | ACFG        | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000000477        |2          | Pica Test                                                         | PICA        | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000000540        |2          | Nira Test                                                         | NIRA        | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000008150        |3          | NIRA Test                                                         | NIRA        | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000000019        |1          | Public Company                                                    | PUBLIC      | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000197548        |2          | Nunes Scholefield Deleon & Co.                                     | NSDC        | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000056731        |2          | eGov Jamaica Limited                                               | EGOVJA      | 4: PUB    | 1: GOV    | 0: DCA    |





#  | 000200786          | 0            | Ministry of Transport and Mining                                         | MTM         | 4: PUB    | 1: GOV    | 0: DCA    |

#  | 000200808       | 2            | Ministry of National Security                                             | MNS         | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000200786       | 23           | MINISTRY OF TRANSPORT & MINING_ REGIONAL OFFICE - ST. ANNS BAY           | MTNS        | 4: PUB    | 1: GOV    | 0: DCA    |
#   | 020231206       | 2            | PASSPORT IMMIGRATION & CITIZENSHIP AGENCY                                | PICA        | 4: PUB    | 1: GOV    | 0: DCA    |
#   | 000056731       | 3            | eGOV Jamaica Limited                                                     | EGOVJA      | 4: PUB    | 1: GOV    | 0: DCA    |
#  | 000000001       | 2            | JDXP DCA TEST                                                            | JDXPTEST    | 4: PUB    | 1: GOV    | 0: DCA    |

# | 020241115       | 2            | NATIONAL IDENTIFICATION AND REGISTRATION ACT                             | NIRA        | 4: PUB    | 1: GOV    | 0: DCA    |
# | 001973959       | 2            | Tax Administration Jamaica                                               | TAXADMIN    | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000000044       | 2            | OPEN DATA AGENCY                                                         | ODA         | 4: PUB    | 1: GOV    | 0: DCA    |
# | 002768400       | 2            | LOCAL GOVERNMENT AGENCY CORPS                                            | LGACORPS    | 4: PUB    | 1: GOV    | 0: DCA    |



# | 000039241        | 4         | AGRI-CHEMICALS FARM & GARDEN STORE                               | ACFG        | 4: PUB    | 1: GOV    | 0: DCA    |
#   | 002139766        | 3         | GOVERNMENT LABS Jamaica- Montego Bay                             | GLj         | 4: PUB    | 1: GOV    | 1: DSA    |


#  | 000103357        | 1        | AL GREAVES JEWELLERY & GIFT SHOP                                 | AGJGS       | 4: PUB    | 1: GOV    | 0: DCA    |

# | 000-200-786      | 11          | Ministry of Transport and Mining                                 | MTM         | 4: PUB    | 1: GOV    | 0: DCA    |

# | 000200808      | 1         | Ministry of National Security                                    | MNS         | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000-200-786      | 25        | MINISTRY OF TRANSPORT & MINING_REGIONAL OFFICE - ST. ANNS BAY    | MTNS        | 4: PUB    | 1: GOV    | 0: DCA    |

# | 020-231-206        | 0         | PASSPORT IMMIGRATION & CITIZENSHIP AGENCY                        | PICA        | 4: PUB    | 1: GOV    | 0: DCA    |
# | 000174912          | 0         | AIR TRANSPORT LICENSING BOARD                                    | ATLB        | 4: PUB    | 1: GOV    | 0: DCA    |


#| 000172499          | 1         | GOVERNMENT ADMINISTRATIVE REFORM PROGRAMME                       |GARP         | 4: PUB    | 1: GOV    | 0: DCA    |


# | 000000752  | 0    | WONG CHEW ONN & CO. LTD.                         | WCOCL      | 4: PUB  | 1: GOV | 0: DCA   |



#  | 000000779  | 0    | ROZANNE SILK & SATIN UNIFORM CENTRE             | RSSUCT     | 4: PUB  | 1: GOV | 0: DCA   |
#  | 000000787  | 0    | FASHION F FASHION FABRICS                        | FFFF       | 4: PUB  | 1: GOV | 0: DCA   |



# | 000000795  | 1    | GEORGE HOSANG DISTRIBUTORS@CO. LTD.             | GHDL       | 4: PUB  | 1: GOV | 0: DCA   |
#  | 000000809  | 0    | G. H. CHONG HARDWARE LTD.                        | GHCHL      | 4: PUB  | 1: GOV | 0: DCA   |
#  | 000000817  | 0    | RECKITT & COLMAN@(WEST INDIES) LTD.             | RCWIL      | 4: PUB  | 1: GOV | 0: DCA   |
#  | 000000825  | 0    | RECKITT & COLMAN (OVERSEAS)@LTD.                | RCOL       | 4: PUB  | 1: GOV | 0: DCA   |
#  | 000000833  | 0    | EAGLE ELE EAGLE ELECTRIC MFG. CO.               | EEEEMC     | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000841  | 0    | SUPERMAI FIRGOS                                 | SFIRGOS    | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000850  | 0    | JAMAICA REINFORCEMENT (S.I.)@CO. LTD.           | JRSICL     | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000866  | 0    | T.M.P. DISTRIBUTORS LTD.                        | TMPDL      | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000884  | 0    | ALCHEM L ALCHEM                                 | ALCHEM     | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000892  | 0    | VACU-LUG (JAMAICA) LTD.                         | VLJL       | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000906  | 0    | PARFUMS JAMAICA LTD.                            | PJL        | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000914  | 0    | JAMAICA MOTOR CYCLE LTD.                        | JMCL       | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000922  | 0    | DALLAS FORTY LTD.                               | DFL        | 4: PUB  | 1: GOV | 0: DCA   |
# | 000000949  | 0    | AERO INTERNATIONAL SHIPPING LTD.                | AISL       | 4: PUB  | 1: GOV | 0: DCA   |
