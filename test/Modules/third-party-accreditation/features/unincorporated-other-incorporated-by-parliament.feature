@unincorporated-by-parliament
Feature: Third Party Accreditation - Unincorporated Entity Incorporated by Parliament
  As a Data Custodian from an unincorporated entity Incorporated by Parliament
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
    Scenario: Complete Third Party Accreditation Application for Unincorporated Entity Incorporated by Parliament
    Given I click on "New Submission" button
    Then I see the Organization/Applicant Information page
    
    # Organization/Applicant Information
    When I fill in the Organization/Applicant Information with:
      | Field                                                           | Value                    |
      | Is the organization incorporated? *                             | No                       |
      | Organization Type *                                             | other/incorporated by parliament |
      | Name of Applying Entity (Max 1000 characters) *                | JN Bank                  |
      | Tax Payer Registration No. *                                    | 000-000-000              |
      | Branch                                                          | 0222                     |
      | Office Number *                                                 | +1123456789              |
      | Email Address *                                                 | alexdowner@gmail.com     |
    And I fill in the Registered Office Address with:
      | Field                                | Value                    |
      | Country *                            | Jamaica                  |
      | Parish / State / Province *          | Kingston                 |
      | General Marker                       | Near Emancipation Park   |
      | Street Number *                      | 10                       |
      | Street Name *                        | 10 Street                |
      | Address 2                            | Street Lane              |
      | City/Town *                          | City                     |
      | Postal Code/ Zip Code *              | 00000                    |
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
    And I click "Next" to proceed to Other Type of Registration page

    # Other Type of Registration
    When I click "Yes" to confirm that the organization is registered or associated under any other law
    And I fill Other Type of Registration details with:
      | Field                               | Value                     |
      | Name of Registration Authority *    | jhon does                 |
      | Registration Number                 | Jamaica                   |
      | Country *                           | 18764445555               |
      | Telephone No. of Authority *        | 1876654545                |
      | Email Address of Authority *        | svevevev@gmail.com        |
      | Website of Authority                | https://www.thhfhfhf.com  |
    And I fill in the head of Authority with:
      | Field                     | Value      |
      | First Name *              | Blues      |
      | Middle Name               | houses     |
      | Last Name *               | fords      |
      | Capacity of Head *        | Directors  |
    And I fill in the Address of Authority with:
      | Field                                        | Value                    |
      | Country *                                    | Jamaica                  |
      | Parish / State / Province *                  | Kingston                 |
      | General Marker                               | near emancipation parks  |
      | Street Number *                              | 11                       |
      | Street Name *                                | loves                    |
      | Address 2                                    | love lanes               |
      | City/Town *                                  | citys                    |
      | Postal Code/ Zip Code *                      | 900000                   |
    And I enter the entity is in good standing details:
      | Question                                                                 | Answer | Details                               |
      | Is the Entity in Good Standing? *                                        | No     | this is me leaving a descriptions     |
    And I click "Add Person" button
    And I enter the Add Person In Charge details with:
      | Field                                         | Value      |
      | First Name *                                  | Blues      |
      | Middle Name                                   | houses     |
      | Last Name *                                   | fords      |
      | Country of Nationality *                      | Jamaica    |
      | Tax Registration Number                       | 1111111    |
      | Branch                                        | 0001       |
      | Capacity in which person is employed *        | Directors  |
    And I fill in the Principal or Mailing Address with:
      | Field                                        | Value                    |
      | Country *                                    | Jamaica                  |
      | Parish                                       | Kingston                 |
      | General Marker                               | near emancipation parks  |
      | Street Number *                              | 11                       |
      | Street Name *                                | loves                    |
      | Address 2                                    | love lanes               |
      | City/Town *                                  | citys                    |
      | Postal Code/ Zip Code *                      | 900000                   |
    And I click "Save and close" button    
    And I click "Next" to proceed to Application History page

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
    And I click "Next" to proceed to Declaration of Truth of Applicant page

    # Declaration of Truth of Applicant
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
      | Other Type of Registration     | Complete  |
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