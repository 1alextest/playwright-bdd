/**
 * Local Entity Locator Configuration
 * Contains all locators specific to local entity registration flow
 *
 * SECTIONS COVERED:
 * ================
 * 1. HOMEPAGE - Initial landing and "Become a Member" entry point
 * 2. MEMBERSHIP AGREEMENT PAGE - Terms acceptance and country selection
 * 3. MEMBER DETAILS PAGE - Company information, contact details, RDC certificate
 * 4. PRIMARY CONTACT PAGE - Personal information, ID documents, address details
 * 5. COMPANY REPRESENTATIVE PAGE - Company representative details and contact info
 * 6. USER ACCOUNTS PAGE - User account creation and management
 * 7. DATA PROTECTION PAGE - Data protection officer information and compliance
 * 8. REVIEW AND SUBMIT PAGE - Final review and application submission
 * 9. CONFIRMATION PAGE - Success confirmation and reference number display
 *
 * NOTES:
 * ======
 * - Local entities SKIP: Company Registration and Local Representative pages
 * - Includes entity-specific dropdown options and field variations
 * - Based on local entity feature file scenarios and business requirements
 * - Part of the Data-Driven Page Object Model pattern
 */


export const LOCAL_ENTITY_LOCATORS = {
  // ===== HOMEPAGE =====
  homepage: {
    becomeMemberButton: '#nav_register',
  },

  // ===== MEMBERSHIP AGREEMENT PAGE =====
  membershipAgreement: {
    pageTitle: 'h2:has-text("Membership Agreement")',
    acceptCheckbox: '#formly_12_agreepage_agreementAccepted_0',
    countryOfRegistrationSelect: '#formly_12_select_memberCountry_1',
    countryOfRegistrationOptions: {
      usa: 'option[value="235: USA"]',
      canada: 'option[value="canada"]',
      uk: 'option[value="uk"]',
    },
    nextButton: '.btn.btn-success',
  },

  // ===== MEMBER DETAILS PAGE =====
  memberDetails: {
    pageTitle: 'h2:has-text("Member Details")',

    // Company Information
    companyTRN: 'role=textbox[name="Company TRN"]',
    branchNumber: 'role=spinbutton[name="Branch Number"]',
    fullOrgName: 'role=textbox[name="Full Name of Organization or"]',
    abbreviatedName: 'role=textbox[name="Abbreviated or Shortened"]',

    // Organization Type and Classification
    organizationType: '#formly_12_select_organizationType_4',
    organizationTypeOptions: {
      corporation: 'option[value="1: COM"]',
      llc: 'option[value="llc"]',
      partnership: 'option[value="partnership"]',
    },
    classification: 'select[name="classification"]',
    classificationOptions: {
      government: 'option[value="1: GOV"]',
      financial: 'option[value="financial"]',
      technology: 'option[value="technology"]',
    },

    // Contact Information
    officePhone: 'role=textbox[name="Office Phone"]',
    officePhone2: 'role=textbox[name="Office Phone #2"]',
    companyEmail: 'role=textbox[name="Company Email"]',

    // Membership Type
    membershipType: 'select[name="membershipType"]',
    membershipTypeOptions: {
      dataConsumerAndCustodian: 'option[value="0: DCA"]',
      dataConsumer: 'option[value="consumer"]',
      dataCustodian: 'option[value="custodian"]',
    },

    // RDC Certificate
    rdcCertificate: 'role=textbox[name="Registered Data Controller Certificate"]',
    certificateExpiry: 'role=textbox[name="Certificate Expiry Date"]',

    // Primary Business Address
    primaryCountry: 'select[name="primaryBusinessAddressCountry"]',
    primaryState: 'select[name="primaryBusinessAddressState"]',
    primaryStreetNumber: 'role=textbox[name="Primary Street Number"]',
    primaryStreetName: 'role=textbox[name="Primary Street Name"]',
    primaryApartmentSuite: 'role=textbox[name="Primary Apartment/Suite/Location Name"]',
    primaryCityTown: 'role=textbox[name="Primary City/Town"]',
    primaryPostalCode: 'role=textbox[name="Primary Postal/Zip Code"]',
    primaryPOBox: 'role=textbox[name="Primary PO Box Number"]',
    primaryPostOffice: 'role=textbox[name="Primary Post Office/Postal Region"]',

    // Same as Primary Checkbox
    sameAsPrimaryCheckbox: 'role=checkbox[name="Same as Primary Place of Business"]',

    // Mailing Address (for foreign entities)
    mailingCountry: 'select[name="mailingAddressCountry"]',
    mailingState: 'select[name="mailingAddressState"]',
    mailingStreetNumber: 'role=textbox[name="Mailing Street Number"]',
    mailingStreetName: 'role=textbox[name="Mailing Street Name"]',
    mailingApartmentSuite: 'role=textbox[name="Mailing Apartment/Suite/Location Name"]',
    mailingCityTown: 'role=textbox[name="Mailing City/Town"]',
    mailingPostalCode: 'role=textbox[name="Mailing Postal/Zip Code"]',
    mailingPOBox: 'role=textbox[name="Mailing PO Box Number"]',
    mailingPostOffice: 'role=textbox[name="Mailing Post Office/Postal Region"]',

    // Navigation
    nextButton: 'role=button[name="Next"]',
    backButton: 'role=button[name="Back"]',
  },


  // ===== PRIMARY CONTACT PAGE =====
  primaryContact: {
    pageTitle: 'h2:has-text("Primary Contact")',

    // Personal Information
    lastName: 'role=textbox[name="Last Name"]',
    firstName: 'role=textbox[name="First Name"]',
    middleName: 'role=textbox[name="Middle Name"]',
    emailAddress: 'role=textbox[name="Email Address"]',
    mobilePhone: 'role=textbox[name="Mobile Phone"]',
    officePhone: 'role=textbox[name="Office Phone"]',
    capacityJobTitle: 'role=textbox[name="Capacity/Job Title"]',

    // Proof of Identity
    idDocument: 'select[name="idDocument"]',
    idDocumentOptions: {
      passport: 'option[value="0: PPT"]',
      nationalId: 'option[value="nationalId"]',
      driversLicense: 'option[value="driversLicense"]',
    },
    countryOfIssue: 'select[name="countryOfIssue"]',
    countryOfIssueOptions: {
      jamaica: 'option[value="111: JAM"]',
      usa: 'option[value="235: USA"]',
      canada: 'option[value="canada"]',
    },
    idNumber: 'role=textbox[name="ID Number"]',
    expiryDate: 'role=textbox[name="Expiry Date"]',

    // Address (Same as Primary checkbox - false for foreign entities)
    sameAsPrimaryCheckbox: 'role=checkbox[name="Same as Primary Place of Business"]',
    addressCountry: 'select[name="addressCountry"]',
    addressRegionStateProvince: 'select[name="addressRegionStateProvince"]',
    addressRegionOptions: {
      illinois: 'option[value="12: IL"]',
      california: 'option[value="ca"]',
      newYork: 'option[value="ny"]',
    },
    addressStreetNumber: 'role=textbox[name="Street Number"]',
    addressStreetName: 'role=textbox[name="Street Name"]',
    addressApartmentSuite: 'role=textbox[name="Apartment/Suite/Location Name"]',
    addressCityTown: 'role=textbox[name="City/Town"]',
    addressPostalCode: 'role=textbox[name="Postal/Zip Code"]',
    addressPOBox: 'role=textbox[name="PO Box Number"]',
    addressPostOffice: 'role=textbox[name="Post Office/Postal Region"]',

    // Navigation
    nextButton: 'role=button[name="Next"]',
    backButton: 'role=button[name="Back"]',
  },


  // ===== COMPANY REPRESENTATIVE PAGE =====
  companyRepresentative: {
    pageTitle: 'h2:has-text("Company Representative")',

    // Personal Information
    lastName: 'role=textbox[name="Last Name"]',
    firstName: 'role=textbox[name="First Name"]',
    middleName: 'role=textbox[name="Middle Name"]',
    emailAddress: 'role=textbox[name="Email Address"]',
    mobilePhone: 'role=textbox[name="Mobile Phone"]',
    officePhone: 'role=textbox[name="Office Phone"]',
    capacityJobTitle: 'role=textbox[name="Capacity/Job Title"]',

    // Proof of Identity
    idDocument: 'select[name="idDocument"]',
    idDocumentOptions: {
      passport: 'option[value="0: PPT"]',
      nationalId: 'option[value="nationalId"]',
      driversLicense: 'option[value="driversLicense"]',
    },
    idNumber: 'role=textbox[name="ID Number"]',
    expiryDate: 'role=textbox[name="Expiry Date"]',
    countryOfIssue: 'select[name="countryOfIssue"]',
    countryOfIssueOptions: {
      jamaica: 'option[value="111: JAM"]',
      usa: 'option[value="235: USA"]',
    },

    // Address
    addressCountry: 'select[name="addressCountry"]',
    regionStateProvince: 'select[name="regionStateProvince"]',
    regionOptions: {
      kingston: 'option[value="62: 02"]',
      stAndrew: 'option[value="stAndrew"]',
    },
    streetNumber: 'role=textbox[name="Street Number"]',
    streetName: 'role=textbox[name="Street Name"]',
    apartmentSuite: 'role=textbox[name="Apartment/Suite/Location Name"]',
    cityTown: 'role=textbox[name="City/Town"]',
    postalCode: 'role=textbox[name="Postal/Zip Code"]',
    poBoxNumber: 'role=textbox[name="PO Box Number"]',
    postOfficeRegion: 'role=textbox[name="Post Office/Region"]',

    // Navigation
    nextButton: 'role=button[name="Next"]',
    backButton: 'role=button[name="Back"]',
  },

  // ===== USER ACCOUNTS PAGE =====
  userAccounts: {
    pageTitle: 'h2:has-text("User Accounts")',

    // First User Account
    user1FirstName: 'role=textbox[name="First Name"]:nth(0)',
    user1LastName: 'role=textbox[name="Last Name"]:nth(0)',
    user1LoginName: 'role=textbox[name="Login Name"]:nth(0)',
    user1Email: 'role=textbox[name="Email Address"]:nth(0)',

    // Second User Account
    user2FirstName: 'role=textbox[name="First Name"]:nth(1)',
    user2LastName: 'role=textbox[name="Last Name"]:nth(1)',
    user2LoginName: 'role=textbox[name="Login Name"]:nth(1)',
    user2Email: 'role=textbox[name="Email Address"]:nth(1)',

    // Add User Buttons
    addUserButton: 'role=button[name="Add User"]',
    addUser3Button: 'role=button[name="Add User #3"]',
    addUser4Button: 'role=button[name="Add User #4"]',
    addUser5Button: 'role=button[name="Add User #5"]',

    // Dynamic User Fields (for users 3-5)
    userFirstName: 'role=textbox[name="First Name"]',
    userLastName: 'role=textbox[name="Last Name"]',
    userLoginName: 'role=textbox[name="Login Name"]',
    userEmail: 'role=textbox[name="Email Address"]',

    // Navigation
    nextButton: 'role=button[name="Next"]',
    backButton: 'role=button[name="Back"]',
  },

  // ===== DATA PROTECTION PAGE =====
  dataProtection: {
    pageTitle: 'h2:has-text("Data Protection Information")',

    // Data Protection Officer Options
    dataProtectionOfficerSelect: 'select[name="dataProtectionOfficer"]',
    dataProtectionOfficerOptions: {
      noInHouseOfficer: 'option:has-text("We do not have a data protection officer in house")',
      haveInHouseOfficer: 'option:has-text("We have a data protection officer in house")',
    },

    // In-house DPO fields (if applicable)
    inHouseDPOFullName: 'role=textbox[name="In House DPO Full Name"]',
    inHouseDPOTRN: 'role=textbox[name="In House DPO TRN"]',
    inHouseDPOEmail: 'role=textbox[name="In House DPO Email"]',
    inHouseDPOPhone: 'role=textbox[name="In House DPO Phone"]',

    // Navigation
    nextButton: 'role=button[name="Next"]',
    backButton: 'role=button[name="Back"]',
  },

  // ===== REVIEW AND SUBMIT PAGE =====
  reviewSubmit: {
    pageTitle: 'h2:has-text("Review & Submit")',

    // Certification
    certificationCheckbox: 'role=checkbox[name="I certify that all the"]',

    // Submit
    submitButton: 'role=button[name="Submit"]',
    backButton: 'role=button[name="Back"]',
  },

  // ===== CONFIRMATION PAGE =====
  confirmation: {
    pageTitle: 'h2:has-text("Membership Request Submitted")',
    confirmationMessage: 'text*="Your request JDXP membership has been received"',
    referenceNumber: '[data-testid="reference-number"]',
    statusDisplay: 'text*="SUBMITTED"',
  },
} as const;