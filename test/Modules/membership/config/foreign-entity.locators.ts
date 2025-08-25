/**
 * Foreign Entity Locator Configuration
 * Contains all locators specific to foreign entity registration flow
 *
 * SECTIONS COVERED:
 * ================
 * 1. HOMEPAGE - Initial landing and "Become a Member" entry point
 * 2. MEMBERSHIP AGREEMENT PAGE - Terms acceptance and country of registration selection
 * 3. MEMBER DETAILS PAGE - Company information, contact details, addresses (primary & mailing)
 * 4. COMPANY REGISTRATION PAGE - Foreign entity registration details and registrar address
 * 5. PRIMARY CONTACT PAGE - Personal information, ID documents, address details
 * 6. LOCAL REPRESENTATIVE PAGE - Local representative details (required for foreign entities)
 * 7. COMPANY REPRESENTATIVE PAGE - Company representative details and contact info
 * 8. USER ACCOUNTS PAGE - Multiple user account creation and management
 * 9. DATA PROTECTION PAGE - Data protection officer information and compliance
 * 10. REVIEW AND SUBMIT PAGE - Final review and application submission
 * 11. CONFIRMATION PAGE - Success confirmation and reference number display
 *
 * NOTES:
 * ======
 * - Foreign entities REQUIRE: Company Registration and Local Representative pages
 * - Includes separate mailing address fields (different from primary business address)
 * - Contains foreign-specific dropdown options and field variations
 * - Based on foreign entity feature file scenarios and business requirements
 * - Part of the Data-Driven Page Object Model pattern
 * - More complex workflow than local entities (11 vs 9 sections)
 */

export const FOREIGN_ENTITY_LOCATORS = {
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

    // Company Information - CSS ID selectors (consistent)
    companyTRN: '#formly_26_trn_trn_0',
    branchNumber: '#formly_26_number_branchNumber_1',
    fullOrgName: '#formly_26_input_organizationName_3',
    abbreviatedName: '#formly_26_input_shortName_4',

    // Organization Type and Classification - CSS ID selectors (consistent)
    organizationType: '#formly_26_select_organizationType_5',
    organizationTypeOptions: {
      business: 'option[value="0: BUS"]',
      company: 'option[value="1: COM"]',
      other: 'option[value="2: OTH"]',
      partnership: 'option[value="3: PAR"]',
      public: 'option[value="4: PUB"]',
      soleProprietor: 'option[value="5: SOL"]',
      unincorporated: 'option[value="6: UNI"]',
    },
    classification: '#formly_26_select_classCode_6',
    classificationOptions: {
      private: 'option[value="13: PRI"]',
      government: 'option[value="14: GOV"]',
      privateAlt: 'option[value="15: PRI"]',
      charity: 'option[value="16: CHA"]',
      ngo: 'option[value="17: NGO"]',
      nonprofit: 'option[value="18: NPR"]',
      trust: 'option[value="19: TRU"]',
      privatePartnership: 'option[value="20: PRI"]',
      governmentPublic: 'option[value="21: GOV"]',
      privateSole: 'option[value="22: PRI"]',
      governmentUnincorporated: 'option[value="23: GOV"]',
      privateUnincorporated: 'option[value="24: PRI"]',
    },

    // Contact Information - CSS ID selectors (consistent)
    officePhone: '#formly_26_phone_officeNumber1_7',
    officePhone2: '#formly_26_phone_officeNumber2_8',
    companyEmail: '#formly_26_email_emailAddress_9',

    // Membership Type - CSS ID selector (consistent)
    membershipType: '#formly_27_select_domainCode_0',
    membershipTypeOptions: {
      dataCustodian: 'option[value="0: DCA"]',
      dataConsumer: 'option[value="1: DSA"]',
      
    },

    // RDC Certificate - CSS ID selectors (consistent)
    rdcCertificate: '#formly_29_input_rdcCertNo_0',
    certificateExpiry: '#formly_29_date_rdcExpirationDate_1',

    // Date Picker Components (for Certificate Expiry)
    datePickerMonth: 'select[aria-label="Select month"]',
    datePickerYear: 'select[aria-label="Select year"]',

    // Primary Business Address (Physical Address) - CSS ID selectors (working)
    primaryCountry: '#formly_39_select_physicalAddress\\.countryCode_0',
    primaryState: '#formly_39_select_physicalAddress\\.region_1',
    primaryStreetNumber: '#formly_39_input_physicalAddress\\.streetNumber_1',
    primaryStreetName: '#formly_39_input_physicalAddress\\.streetName_2',
    primaryApartmentSuite: '#formly_39_input_physicalAddress\\.description_3',
    primaryCityTown: '#formly_39_input_physicalAddress\\.community_4',
    primaryPostalCode: '#formly_39_input_physicalAddress\\.postal_5',
    primaryPOBox: '#formly_39_input_physicalAddress\\.poBox_6',
    primaryPostOffice: '#formly_39_input_physicalAddress\\.postOffice_7',

    // Same as Primary Checkbox - CSS ID selector (working)
    sameAsPrimaryCheckbox: '#formly_48_checkbox_mailingAddress\\.copy_loc_0',

    // Mailing Address (for foreign entities) - CSS ID selectors (working)
    mailingCountry: '#formly_50_select_mailingAddress\\.countryCode_0',
    mailingState: '#formly_50_select_mailingAddress\\.region_1',
    mailingStreetNumber: '#formly_50_input_mailingAddress\\.streetNumber_2',
    mailingStreetName: '#formly_50_input_mailingAddress\\.streetName_3',
    mailingApartmentSuite: '#formly_50_input_mailingAddress\\.description_4',
    mailingCityTown: '#formly_50_input_mailingAddress\\.community_5',
    mailingPostalCode: '#formly_50_input_mailingAddress\\.postal_6',
    mailingPOBox: '#formly_50_input_mailingAddress\\.poBox_7',
    mailingPostOffice: '#formly_50_input_mailingAddress\\.postOffice_8',

    // Navigation
    nextButton: 'button:has-text("Next")',
    backButton: 'button:has-text("Back")',
  },

  // ===== COMPANY REGISTRATION PAGE (Foreign entities only) =====
  companyRegistration: {
    pageTitle: 'h2:has-text("Company Registration")',

    // Registration Details - CSS ID selectors (consistent)
    companyRegNumber: '#formly_56_input_companyRegData\\.registrationNumber_0',
    dateOfIncorporation: '#formly_56_date_companyRegData\\.incorporationDate_1',
    nameOfRegistrationAuthority: '#formly_56_input_companyRegData\\.registrarName_2',
    websiteOfRegistrationAuthority: '#formly_56_input_companyRegData\\.registrarWebsite_3',
    stateOfIncorporation: '#formly_56_select_companyRegData\\.incorporationRegion_4',
    stateOfIncorporationOptions: {
      california: 'option[value="4: CA"]',
      newYork: 'option[value="ny"]',
      texas: 'option[value="tx"]',
    },

    // Registrar Address - CSS ID selectors (consistent)
    registrarCountry: '#formly_66_select_companyRegData\\.registrarAddress\\.countryCode_0',
    registrarRegionStateProvince: '#formly_66_select_companyRegData\\.registrarAddress\\.region_1',
    registrarStreetNumber: '#formly_66_input_companyRegData\\.registrarAddress\\.streetNumber_1',
    registrarStreetName: '#formly_66_input_companyRegData\\.registrarAddress\\.streetName_2',
    registrarApartmentSuite: '#formly_66_input_companyRegData\\.registrarAddress\\.description_3',
    registrarCityTown: '#formly_66_input_companyRegData\\.registrarAddress\\.community_4',
    registrarPostalCode: '#formly_66_input_companyRegData\\.registrarAddress\\.postal_5',
    registrarPOBox: '#formly_66_input_companyRegData\\.registrarAddress\\.poBox_6',
    registrarPostOffice: '#formly_66_input_companyRegData\\.registrarAddress\\.postOffice_7',

    // Navigation - Consistent button selectors
    nextButton: 'button:has-text("Next")',
    backButton: 'button:has-text("Back")',
  },

  // ===== PRIMARY CONTACT PAGE =====
  primaryContact: {
    pageTitle: 'h2:has-text("Primary Contact")',

    // Personal Information - CSS ID selectors (consistent)
    lastName: '#formly_76_person_name_primaryContact\\.lastName_0',
    firstName: '#formly_76_person_name_primaryContact\\.firstName_1',
    middleName: '#formly_76_person_name_primaryContact\\.middleNames_2',
    emailAddress: '#formly_76_email_primaryContact\\.email_3',
    mobilePhone: '#formly_76_phone_primaryContact\\.mobile_4',
    officePhone: '#formly_76_phone_primaryContact\\.workPhone_5',
    capacityJobTitle: '#formly_76_input_primaryContact\\.capacity_6',

    // Proof of Identity - CSS ID selectors (consistent)
    idDocument: '#formly_80_select_primaryContact\\.idDoc\\.idType_0',
    idDocumentOptions: {
      passport: 'option[value="0: PPT"]',
      nationalId: 'option[value="nationalId"]',
      driversLicense: 'option[value="driversLicense"]',
    },
    countryOfIssue: '#formly_80_select_primaryContact\\.idDoc\\.issueCountry_1',
    countryOfIssueOptions: {
      jamaica: 'option[value="111: JAM"]',
      usa: 'option[value="235: USA"]',
      canada: 'option[value="canada"]',
    },
    idNumber: '#formly_80_input_primaryContact\\.idDoc\\.idNumber_2',
    expiryDate: '#formly_80_date_primaryContact\\.idDoc\\.expires_3',

    // Address - CSS ID selectors (consistent)
    sameAsPrimaryCheckbox: '#formly_89_checkbox_primaryContact\\.addr\\.copy_loc_0',
    addressCountry: '#formly_91_select_primaryContact\\.addr\\.countryCode_0',
    addressRegionStateProvince: '#formly_91_select_primaryContact\\.addr\\.region_1',
    addressRegionOptions: {
      illinois: 'option[value="12: IL"]',
      california: 'option[value="ca"]',
      newYork: 'option[value="ny"]',
    },
    addressStreetNumber: '#formly_91_input_primaryContact\\.addr\\.streetNumber_2',
    addressStreetName: '#formly_91_input_primaryContact\\.addr\\.streetName_3',
    addressApartmentSuite: '#formly_91_input_primaryContact\\.addr\\.description_4',
    addressCityTown: '#formly_91_input_primaryContact\\.addr\\.community_5',
    addressPostalCode: '#formly_91_input_primaryContact\\.addr\\.postal_6',
    addressPOBox: '#formly_91_input_primaryContact\\.addr\\.poBox_7',
    addressPostOffice: '#formly_91_input_primaryContact\\.addr\\.postOffice_8',

    // Navigation - Consistent button selectors
    nextButton: 'button:has-text("Next")',
    backButton: 'button:has-text("Back")',
  },

  // ===== LOCAL REPRESENTATIVE PAGE (Foreign entities only) =====
  localRepresentative: {
    pageTitle: 'h2:has-text("Local Representative")',

    // Personal Information - CSS ID selectors (consistent)
    lastName: '#formly_101_person_name_localRep\\.lastName_0',
    firstName: '#formly_101_person_name_localRep\\.firstName_1',
    middleName: '#formly_101_person_name_localRep\\.middleNames_2',
    emailAddress: '#formly_101_email_localRep\\.email_3',
    mobilePhone: '#formly_101_phone_localRep\\.mobile_4',
    officePhone: '#formly_101_phone_localRep\\.workPhone_5',
    capacityJobTitle: '#formly_101_input_localRep\\.capacity_6',

    // Proof of Identity - CSS ID selectors (consistent)
    idDocument: '#formly_105_select_localRep\\.idDoc\\.idType_0',
    idDocumentOptions: {
      passport: 'option[value="0: PPT"]',
      nationalId: 'option[value="nationalId"]',
      driversLicense: 'option[value="driversLicense"]',
    },
    idNumber: '#formly_105_input_localRep\\.idDoc\\.idNumber_2',
    expiryDate: '#formly_105_date_localRep\\.idDoc\\.expires_3',
    countryOfIssue: '#formly_105_select_localRep\\.idDoc\\.issueCountry_1',
    countryOfIssueOptions: {
      jamaica: 'option[value="111: JAM"]',
      usa: 'option[value="235: USA"]',
    },

    // Address - CSS ID selectors (consistent)
    addressCountry: '#formly_115_select_localRep\\.addr\\.countryCode_0',
    parish: '#formly_115_select_localRep\\.addr\\.region_1',
    parishOptions: {
      kingston: 'option[value="5: 02"]',
      stAndrew: 'option[value="62: 02"]',
      stCatherine: 'option[value="stCatherine"]',
    },
    streetNumber: '#formly_115_input_localRep\\.addr\\.streetNumber_1',
    streetName: '#formly_115_input_localRep\\.addr\\.streetName_2',
    apartmentSuite: '#formly_115_input_localRep\\.addr\\.description_3',
    cityTown: '#formly_115_input_localRep\\.addr\\.community_4',
    postalCode: '#formly_115_input_localRep\\.addr\\.postal_5',
    poBoxNumber: '#formly_115_input_localRep\\.addr\\.poBox_6',
    postOfficeRegion: '#formly_115_input_localRep\\.addr\\.postOffice_7',

    // Navigation - Consistent button selectors
    nextButton: 'button:has-text("Next")',
    backButton: 'button:has-text("Back")',
  },

  // ===== COMPANY REPRESENTATIVE PAGE =====
  companyRepresentative: {
    pageTitle: 'h2:has-text("Company Representative")',

    // Personal Information - CSS ID selectors (consistent)
    lastName: '#formly_125_person_name_companyRep\\.lastName_0',
    firstName: '#formly_125_person_name_companyRep\\.firstName_1',
    middleName: '#formly_125_person_name_companyRep\\.middleNames_2',
    emailAddress: '#formly_125_email_companyRep\\.email_3',
    mobilePhone: '#formly_125_phone_companyRep\\.mobile_4',
    officePhone: '#formly_125_phone_companyRep\\.workPhone_5',
    capacityJobTitle: '#formly_125_input_companyRep\\.capacity_6',
    jobTitle: '#formly_125_input_companyRep\\.capacity_6', // Alias for capacityJobTitle

    // Proof of Identity - CSS ID selectors (consistent)
    idDocument: '#formly_129_select_companyRep\\.idDoc\\.idType_0',
    idDocumentOptions: {
      passport: 'option[value="0: PPT"]',
      nationalId: 'option[value="nationalId"]',
      driversLicense: 'option[value="driversLicense"]',
    },
    idNumber: '#formly_129_input_companyRep\\.idDoc\\.idNumber_2',
    expiryDate: '#formly_129_date_companyRep\\.idDoc\\.expires_3',
    countryOfIssue: '#formly_129_select_companyRep\\.idDoc\\.issueCountry_1',
    countryOfIssueOptions: {
      jamaica: 'option[value="111: JAM"]',
      usa: 'option[value="235: USA"]',
    },

    // Address - CSS ID selectors (consistent)
    sameAsLocalRepCheckbox: '#formly_138_checkbox_companyRep\\.addr\\.copy_loc_0',
    addressCountry: '#formly_140_select_companyRep\\.addr\\.countryCode_0',
    regionStateProvince: '#formly_140_select_companyRep\\.addr\\.region_1',
    regionOptions: {
      kingston: 'option[value="62: 02"]',
      stAndrew: 'option[value="stAndrew"]',
    },
    streetNumber: '#formly_140_input_companyRep\\.addr\\.streetNumber_2',
    streetName: '#formly_140_input_companyRep\\.addr\\.streetName_3',
    apartmentSuite: '#formly_140_input_companyRep\\.addr\\.description_4',
    cityTown: '#formly_140_input_companyRep\\.addr\\.community_5',
    postalCode: '#formly_140_input_companyRep\\.addr\\.postal_6',
    poBoxNumber: '#formly_140_input_companyRep\\.addr\\.poBox_7',
    postOfficeRegion: '#formly_140_input_companyRep\\.addr\\.postOffice_8',

    // Navigation - Consistent button selectors
    nextButton: 'button:has-text("Next")',
    backButton: 'button:has-text("Back")',
  },

  // ===== USER ACCOUNTS PAGE =====
  userAccounts: {
    pageTitle: 'h2:has-text("User Accounts")',

    // First User Account - CSS ID selectors (consistent)
    user1FirstName: '#formly_147_person_name_givenName_0',
    user1LastName: '#formly_147_person_name_lastName_1',
    user1LoginName: '#formly_147_input_loginName_3',
    user1Email: '#formly_147_email_emailAddress_2',
    user1Description: '#formly_147_input_description_4',

    // Second User Account - CSS ID selectors (consistent)
    user2FirstName: '#formly_152_person_name_givenName_0',
    user2LastName: '#formly_152_person_name_lastName_1',
    user2LoginName: '#formly_152_input_loginName_3',
    user2Email: '#formly_152_email_emailAddress_2',
    user2Description: '#formly_152_input_description_4',

    // Add User Buttons - All use the same "Add user" button (lowercase)
    addUserButton: 'button:has-text("Add user")',
    addUser3Button: 'button:has-text("Add user")',
    addUser4Button: 'button:has-text("Add user")',
    addUser5Button: 'button:has-text("Add user")',

    // Third User Account - CSS ID selectors (specific)
    user3FirstName: '#formly_177_person_name_givenName_0',
    user3LastName: '#formly_177_person_name_lastName_1',
    user3LoginName: '#formly_177_input_loginName_3',
    user3Email: '#formly_177_email_emailAddress_2',
    user3Description: '#formly_177_input_description_4',

    // Fourth User Account - CSS ID selectors (specific)
    user4FirstName: '#formly_201_person_name_givenName_0',
    user4LastName: '#formly_201_person_name_lastName_1',
    user4LoginName: '#formly_201_input_loginName_3',
    user4Email: '#formly_201_email_emailAddress_2',
    user4Description: '#formly_201_input_description_4',

    // Fifth User Account - CSS ID selectors (specific)
    user5FirstName: '#formly_231_person_name_givenName_0',
    user5LastName: '#formly_231_person_name_lastName_1',
    user5LoginName: '#formly_231_input_loginName_3',
    user5Email: '#formly_231_email_emailAddress_2',
    user5Description: '#formly_231_input_description_4',

    // Dynamic User Fields (fallback - should not be needed now)
    userFirstName: 'input[id*="person_name_givenName"]',
    userLastName: 'input[id*="person_name_lastName"]',
    userLoginName: 'input[id*="input_loginName"]',
    userEmail: 'input[id*="email_emailAddress"]',
    userDescription: 'input[id*="input_description"]',

    // Navigation - Consistent button selectors
    nextButton: 'button:has-text("Next")',
    backButton: 'button:has-text("Back")',
  },

  // ===== DATA PROTECTION PAGE =====
  dataProtection: {
    pageTitle: 'h2:has-text("Data Protection Information")',

    // Data Protection Officer Options - CSS ID selector (specific)
    dataProtectionOfficerSelect: '#formly_158_select_dpoSetting_0',
    dataProtectionOfficerOptions: {
      noInHouseOfficer: 'option:has-text("We do not have a data protection officer in house")',
      haveInHouseOfficer: 'option:has-text("We have a data protection officer in house")',
    },

    // In-house DPO fields (if applicable)
    inHouseDPOFullName: 'role=textbox[name="In House DPO Full Name"]',
    inHouseDPOTRN: 'role=textbox[name="In House DPO TRN"]',
    inHouseDPOEmail: 'role=textbox[name="In House DPO Email"]',
    inHouseDPOPhone: 'role=textbox[name="In House DPO Phone"]',

    // External DPO fields (when "We employ an external data protection office" is selected)
    externalDPOFullName: '#formly_158_input_dpoName_1',        // Full Name *
    externalDPOTRN: '#formly_158_trn_dpoTrn_2',               // TRN *
    externalDPOBranch: '#formly_158_number_dpoTrnBranch_3',   // Branch (optional)
    externalDPOEmail: '#formly_158_email_dpoEmail_4',         // Email Address *
    externalDPOPhone: '#formly_158_phone_dpoContactNumber_5', // Phone Number *

    // Navigation - CSS selectors work more reliably than role-based selectors
    nextButton: 'button:has-text("Next")',
    backButton: 'button:has-text("Back")',
  },

  // ===== DATA PROTECTION PAGE =====
  dataProtection: {
    pageTitle: 'h2:has-text("Data Protection Information")',
    
    // Data Protection Officer Selection
    dataProtectionOfficerSelect: '#formly_158_select_dpoSetting_0',
    
    // In-house DPO Fields (when "We have a data protection officer in house" is selected)
    inHouseDPOFullName: '#formly_158_input_dpoName_1',
    inHouseDPOTRN: '#formly_158_trn_dpoTrn_2',
    inHouseDPOEmail: '#formly_158_email_dpoEmail_4',
    inHouseDPOPhone: '#formly_158_phone_dpoContactNumber_5',
    
    // External DPO Fields (when "We employ an external data protection office" is selected)
    externalDPOFullName: '#formly_158_input_dpoName_1',
    externalDPOTRN: '#formly_158_trn_dpoTrn_2',
    externalDPOBranch: '#formly_158_number_dpoTrnBranch_3',
    externalDPOEmail: '#formly_158_email_dpoEmail_4',
    externalDPOPhone: '#formly_158_phone_dpoContactNumber_5',
    
    // Navigation
    nextButton: 'button:has-text("Next")',
    backButton: 'button:has-text("Back")',
  },

  // ===== REVIEW AND SUBMIT PAGE =====
  reviewSubmit: {
    pageTitle: 'h2:has-text("Review & Submit")',

    // Certification - CSS ID selector (specific)
    certificationCheckbox: '#formly_159_checkbox__0',

    // Submit - CSS selectors work more reliably than role-based selectors
    submitButton: 'button:has-text("Submit")',
    backButton: 'button:has-text("Back")',
  },

  // ===== CONFIRMATION PAGE =====
  confirmation: {
    pageTitle: 'h2:has-text("Membership Request Submitted")',
    confirmationMessage: 'text*="Your request JDXP membership has been received"',
    referenceNumber: '[data-testid="reference-number"]',
    statusDisplay: 'text*="SUBMITTED"',
  },
} as const;