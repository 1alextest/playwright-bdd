@incorporated-partnership
Feature: Third Party Accreditation - Incorporated Partnership
  As a Data Custodian from an incorporated entity Partnership
  I want to apply for third-party accreditation
  So that I can become an accredited third party for JDXP services

Background:
    Given I am on the JDXP homepage for third-party accreditation
    When I click on "Sign-in" button
    Then I should see the login page
    When I login with valid Data Custodian credentials
    Then I should see the dashboard
    When I click on "Accreditation Submissions" on the left sidebar
    Then I should see the My Applications page

    @smoke @happy-path
    Scenario: Complete Third Party Accreditation Application for Incorporated Partnership
    Given I click on "New Submission" button
    Then I see the Organization/Applicant Information page
    
    # Organization/Applicant Information
    When I fill in the Organization/Applicant Information with:
      | Field                                                           | Value                    |
      | Is the organization incorporated? *                             | yes                      |
      | Organization Type *                                             | Partnership              |
      | Name of Organization (Max 1000 characters) *                    | Third Party Organization |
      | Type of Partnership *                                           | General                  |
      | Tax Payer Registration No. *                                    | 000-000-000              |
      | Branch                                                          | 0222                     |
      | Country of Incorporation *                                      | Jamaica                  |
      | Office Number *                                                 | +1123456789              |
      | Email Address *                                                 | alexdowner@gmail.com     |
      | Registration Number *                                           | 123456678                |
      | Date of Registration *                                          | 2024-03-20               |
    And I fill in the Registered Office Address with:
      | Field                                | Value                    |
      | Country *                            | Jamaica                  |
      | Parish *                             | Kingston                 |
      | General Marker                       | Near Emancipation Park   |
      | Street Number *                      | 10                       |
      | Street Name *                        | 10 Street                |
      | Address 2                            | Street Lane              |
      | City/Town *                          | City                     |
      | Postal Code/ Zip Code *              | 00000                    |
    And I click on "Add Managing Partner" button
    And I enter the details for the Managing Partners with:
      | Given/First Name                     | Blob                     | 
      | Middle Name                          | Tony                     |
      | Last/Family Name                     | Clarke                   |
      | Nationality *                        | Jamaica                  |
      | Country of Residence *               | Jamaica                  |
      | Identification Type *                | Tax Payer Registration Number (TRN) |
      | Document Number *                    | 111111111                        |
      | Mobile Number *                      | 8764696830               |
      | Email Address *                      | alexdowner@gmail.com     |
      | Proof of Identity *                  | National ID (Jamaica)    | 
      | Proof of Identity Expiry *           | 2025-07-10                 |
    And I fill in the Beneficiary Principal or Mailing Address with:
      | Country *                            | Jamaica                  |
      | Parish *                             | Kingston                 |
      | General Marker                       | near emancipation park   |
      | Street Number *                      | 12                       |
      | Street Name *                        | 12 lane                  |
      | Address 2                            | Love Lane                |
      | City/Town *                          | City                     |
      | Postal Code/ Zip Code *              | 00000                    |
    And I click "Save and close" button
    And I click on "Add Other Partner" button
    And I enter the details for the Add Partner with:
      | Given/First Name                     | Blob                     | 
      | Middle Name                          | Tony                     |
      | Last/Family Name                     | Clarke                   |
      | Nationality *                        | Jamaica                  |
      | Country of Residence *               | Jamaica                  |
      | Identification Type *                | Tax Payer Registration Number (TRN) |
      | Document Number *                    | 111111111                        |
      | Mobile Number *                      | 8764696830               |
      | Email Address *                      | alexdowner@gmail.com     |
      | Proof of Identity *                  | National ID (Jamaica)    | 
      | Proof of Identity Expiry *           | 2025-07-10                 |
    And I fill in the Beneficiary Principal or Mailing Address with:
      | Country *                            | Jamaica                  |
      | Parish *                             | Kingston                 |
      | General Marker                       | near emancipation park   |
      | Street Number *                      | 12                       |
      | Street Name *                        | 12 lane                  |
      | Address 2                            | Love Lane                |
      | City/Town *                          | City                     |
      | Postal Code/ Zip Code *              | 00000                    |
    And I click "Save and close" button
    And I select "Yes" for Applicant subjected to any regulation
    And I click "Next" to proceed to representative information page

    # Representative Information
    When I fill in the representative information with:
      | Field                                  | Value                    |
      | First Name *                           | jane                     |
      | Middle Name                            | brown                    |
      | Last Name                              | thompson                 |
      | Capacity/Job Title *                   | QA Analyst               |
      | Mobile Number *                        | +18765552020             |
      | Email Address *                        | alexdowner@gmail.com     |
      | Country of Residence *                 | Jamaica                  |
      | Identification Type *                  | National ID (Jamaica)    |
      | Identification Number*                 | 111111111                |
      | Proof of Identity *                    | National ID (Jamaica)    |
      | Document Number *                      | 111111111                |
      | ID Expiry Date *                       | 08/21/2025               |
      | Document Country of Issue *            | Jamaica                  |
    And I click "Next" to proceed to organization governance page

    # Organization Governance
    When I select "Company Limited by Guarantee" as company type
    And I click "Add Voters" button 
    And I enter the details of the Personal Information details with:
      | Given/First Name  | Middle Name | Last/Family Name | Nationality * | Country of Residence * | Identification Type * | Document Number * | Mobile Number *    | Email               |
      | tom               | tommy       | brown            | Jamaica       | Jamaica                | TRN                   | 01876444202       | +18764442023       | alexdowner@gmail.com |
    And I fill in the Mailing Address with:
      | Country *  | Parish * | General Marker | Street Number * | Street Name * | Address 2 | City/Town * | Postal Code/ Zip Code * | 
      | Jamaica    | Kingston | near park      | 12              | Main Street   | Suite 2   | Kingston    | 00000                   |
    And I click "Save and close" button
    And I click "Yes" for the applicant a part of a group of entities or affiliated 
    And I click the "Add Group of Entity Beneficial" button
    And I enter the details of the Add Beneficial Owner information with:
      | Name of Entity *            | Adding a Entity |
      | Country of Registration *   | Jamaica         |
    And I click "Save and close" button
    And I select "Yes" for the applicant a beneficial ownership due to ultimate effective control
    And I click the "Add Beneficial" button
    And I enter the details of the Add Personal Information with:
      | Given/First Name  | Middle Name | Last/Family Name | Nationality * | Country of Residence * | Identification Type * | Document Number * | Mobile Number *    | Email               |
      | tom               | tommy       | brown            | Jamaica       | Jamaica                | TRN                   | 01876444202       | +18764442023       | alexdowner@gmail.com |
    And I fill in the Mailing Address with:
      | Country *  | Parish * | General Marker | Street Number * | Street Name * | Address 2 | City/Town * | Postal Code/ Zip Code * | 
      | Jamaica    | Kingston | near park      | 12              | Main Street   | Suite 2   | Kingston    | 00000                   |
    And I click "Save and close" button
    And I click the "Add Company Officers" button
    And I enter the details of the Add company Officer with:
      | Given/First Name  | Middle Name | Last/Family Name | Nationality * | Country of Residence * | Identification Type * | Document Number * | Mobile Number *    | Email               |
      | tom               | tommy       | brown            | Jamaica       | Jamaica                | TRN                   | 01876444202       | +18764442023       | alexdowner@gmail.com |
    And I fill in the Mailing Address with:
      | Country *  | Parish * | General Marker | Street Number * | Street Name * | Address 2 | City/Town * | Postal Code/ Zip Code * | 
      | Jamaica    | Kingston | near park      | 12              | Main Street   | Suite 2   | Kingston    | 00000                   |
    And I click "Save and close" button
    And I click "Next" to proceed to application history page

    # Application History
    When I answer application history questions:
      | Question                                                                                                                           | Answer | Details                  |
      | Has the applicant ever applied for a licence or registration under any Jamaican law and been refused?                              | Yes    | leaving a descriptions   |
      | Has the applicant been granted a licence or registration under any Jamaican law that was revoked?                                  | Yes    | leaving a descriptions   |
      | Is the applicant the holder of a licence in a regulated market or environment in any other country?                                | Yes    | leaving a descriptions   |
      | Has the applicant ever been refused a licence or registration in any other country?                                                | Yes    | leaving a descriptions   |
      | Has the applicant ever been refused a licence or registration in any other country?                                                | Yes    | -                        |
      | (a) The defendant or respondent in any proceedings in any court in any jurisdiction in any part of the world involving fraud?      | Yes    | leaving a descriptions   | 
      | (b) At any time declared bankruptcy or made voluntary assignment in bankruptcy?                                                     | Yes    | leaving a descriptions   |
    And I upload the Certified Copy of Discharge after selecting yes for declaring bankruptcy
    And I click "Next" to proceed to auditor information page

    # Auditor Information
    When I fill in auditor details:
      | Field                     | Value                    |
      | Name of Auditor *         | blob millers             |
      | Telephone Number *        | +18765559998             |
      | Email Address *           | alexdowner@gmail.com     |
      | Facsimile Number          | +187646692355            |
    And I fill in the Business Address of Auditor with:
      | Field                       | Value                    |
      | Country *                   | Jamaica                  |
      | Parish *                    | Kingston                 |
      | General Marker              | near emancipation parks  |
      | Street Number *             | 15                       |
      | Street Name *               | lanes                    |
      | Address 2                   | love lanes               |
      | City/Town *                 | Citys                    |
      | Postal Code/ Zip Code *     | 900000                   |
    And I upload the Latest Audited Financial Statements
    And I click "Next" to proceed to regulatory body page

    # Regulatory Body
    When I fill in regulatory body details:
      | Field                         | Value                     |
      | Name of Regulator *           | jhon does                 |
      | Country Of Regulation *       | Jamaica                   |
      | Telephone No. of Regulator *  | 18764445555               |
      | Facsimile No. of Regulator    | 1876654545                |
      | Email Address of Regulator *  | svevevev@gmail.com        |
      | Website of Regulator          | https://www.thhfhfhf.com  |
    And I fill in the head of regulation entity with:
      | Field                     | Value      |
      | First Name *              | Blues      |
      | Middle Name               | houses     |
      | Last Name                 | fords      |
      | Capacity of Head *        | Directors  |
    And I fill in the Address of Regulator with:
      | Field                     | Value                    |
      | Country *                 | Jamaica                  |
      | Parish *                  | Kingston                 |
      | General Marker            | near emancipation parks  |
      | Street Number *           | 11                       |
      | Street Name *             | loves                    |
      | Address 2                 | love lanes               |
      | City/Town *               | citys                    |
      | Postal Code/ Zip Code *   | 900000                   |
    And I enter the entity is in good standing details:
      | Question                                                                 | Answer | Details                               |
      | Is the Entity in Good Standing? *                                        | No     | this is me leaving a descriptions     |
    And I click "Next" to proceed to data protection and privacy page

    # Data Protection and Privacy
    When I answer data protection questions:
      | Question                                                                                                                                                               | Answer | Details                  |
      | Is the applicant registered as a data controller? *                                                                                                                    | Yes    | leave a descriptions     |
      | Has the applicant appointed a data protection officer (DPO) or is there any staff member who is assigned the role or functions of a data protection officer? *         | Yes    | leave a descriptions     |
      | Does the training for staff include awareness of their data protection responsibilities? *                                                                             | Yes    | leave a descriptions     |
      | Does the organization transfer data outside of Jamaica? *                                                                                                              | No     | -                        |
      | Is there an acceptable use policy (AUP) that all officers, employees and contractors must comply with to protect personal information? *                               | Yes    | leave a descriptions     |
      | What are the arrangements in place to protect personal information? *                                                                                                  | Yes    | leave a descriptions     |
      | Has the organisation ever been subjected to a data breach? If so, please describe the steps taken to mitigate and prevent future breaches. *                           | Yes    | leave a descriptions     |
    And I check the declaration checkbox
    And I click "Next" to proceed to declaration and signature page

    # Declaration and Signature
    When I fill in declaration details:
      | Field                 | Value        |
      | Declarant Name        | bob miller   |
      | Capacity of Declarant | Director     |
    And I select "Sign on Screen" option
    And I provide my signature on the canvas
    And I confirm the signature
    And I click "Next" to proceed to review and submission page

    # Review and Submit
    When I review all the entered information
    Then I should see all sections completed:
      | Section                        | Status    |
      | Organization Information       | Complete  |
      | Representative Information     | Complete  |
      | Organization Governance        | Complete  |
      | Application History            | Complete  |
      | Auditor Information           | Complete  |
      | Regulatory Body               | Complete  |
      | Data Protection & Privacy     | Complete  |
      | Declaration and Signature     | Complete  |
    And the "Submit Application" button should be visible
    When I click "Submit Application"
    Then the application should be submitted successfully
    And I should receive a confirmation message
    And I should be provided with a reference number