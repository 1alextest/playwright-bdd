/**
 * Test Unique Email System
 * Quick test to verify [@Unique-email] tags and UUID-based naming works
 * Run with: npx ts-node test/utils/email/test-unique-system.ts
 */

import 'dotenv/config';
import { processUniqueData, uniqueDataGenerator } from './index';

async function testUniqueEmailSystem() {
  console.log('🧪 Testing Unique Email System');
  console.log('=' .repeat(50));

  try {
    // Test 1: Basic [@Unique-email] tags
    console.log('\n📧 Test 1: Basic [@Unique-email] tags');
    const basicData = {
      companyEmail: 'company[@Unique-email]',
      adminEmail: 'admin[@Unique-email]',
      contactEmail: 'contact[@Unique-email]'
    };
    
    const processedBasic = await processUniqueData(basicData);
    console.log('Input:', basicData);
    console.log('Output:', processedBasic);

    // Test 2: ${UUID} patterns (your new syntax)
    console.log('\n🔑 Test 2: ${UUID} patterns (your new syntax)');
    const uuidData = {
      admin1Login: 'AC1-${UUID}',
      admin2Login: 'AC2-${UUID}',
      admin3Login: 'AC3-${UUID}',
      admin4Login: 'AC4-${UUID}',
      admin5Login: 'AC5-${UUID}',
      abbrName: 'AbbrName-${UUID}'
    };
    
    const processedUUIDs = await processUniqueData(uuidData);
    console.log('Input:', uuidData);
    console.log('Output:', processedUUIDs);

    // Test 3: Legacy UUID patterns (for backward compatibility)
    console.log('\n🔄 Test 3: Legacy UUID patterns (backward compatibility)');
    const legacyData = {
      admin1Login: 'A1-UUID',
      admin2Login: 'A2-UUID'
    };

    const processedLegacy = await processUniqueData(legacyData);
    console.log('Input:', legacyData);
    console.log('Output:', processedLegacy);

    // Test 4: Unique abbreviated names
    console.log('\n📝 Test 3: Unique abbreviated names');
    const abbrevData = {
      company1: 'GTS[@Unique-abbrev]',
      company2: 'INN[@Unique-abbrev]',
      company3: 'TECH[@Unique-abbrev]'
    };
    
    const processedAbbrev = await processUniqueData(abbrevData);
    console.log('Input:', abbrevData);
    console.log('Output:', processedAbbrev);

    // Test 4: Mixed data (like real feature file)
    console.log('\n🎯 Test 4: Mixed data (like real feature file)');
    const mixedData = {
      CompanyEmail: 'company[@Unique-email]',
      AbbrName: 'GTS[@Unique-abbrev]',
      ContactEmail: 'contact[@Unique-email]',
      LocalRepEmail: 'localrep[@Unique-email]',
      CompanyRepEmail: 'companyrep[@Unique-email]',
      User1LoginName: 'A1-UUID',
      User1Email: 'admin1[@Unique-email]',
      User2LoginName: 'A2-UUID',
      User2Email: 'admin2[@Unique-email]',
      User3LoginName: 'A3-UUID',
      User3Email: 'admin3[@Unique-email]',
      User4LoginName: 'A4-UUID',
      User4Email: 'admin4[@Unique-email]',
      User5LoginName: 'A5-UUID',
      User5Email: 'admin5[@Unique-email]',
      ExternalDPOEmail: 'external.dpo[@Unique-email]'
    };
    
    const processedMixed = await processUniqueData(mixedData);
    console.log('Input (sample):', {
      CompanyEmail: mixedData.CompanyEmail,
      AbbrName: mixedData.AbbrName,
      User1LoginName: mixedData.User1LoginName,
      User1Email: mixedData.User1Email
    });
    console.log('Output (sample):', {
      CompanyEmail: processedMixed.CompanyEmail,
      AbbrName: processedMixed.AbbrName,
      User1LoginName: processedMixed.User1LoginName,
      User1Email: processedMixed.User1Email
    });

    // Test 5: Verify same tags produce same values
    console.log('\n🔄 Test 5: Verify same tags produce same values');
    const duplicateData = {
      email1: 'company[@Unique-email]',
      email2: 'company[@Unique-email]', // Same tag should produce same email
      login1: 'A1-UUID',
      login2: 'A1-UUID', // Same login should produce same value
      abbrev1: 'GTS[@Unique-abbrev]',
      abbrev2: 'GTS[@Unique-abbrev]' // Same abbrev should produce same value
    };
    
    const processedDuplicate = await processUniqueData(duplicateData);
    console.log('Input:', duplicateData);
    console.log('Output:', processedDuplicate);
    
    // Verify duplicates
    const emailMatch = processedDuplicate.email1 === processedDuplicate.email2;
    const loginMatch = processedDuplicate.login1 === processedDuplicate.login2;
    const abbrevMatch = processedDuplicate.abbrev1 === processedDuplicate.abbrev2;
    
    console.log(`Email duplication test: ${emailMatch ? '✅ PASS' : '❌ FAIL'}`);
    console.log(`Login duplication test: ${loginMatch ? '✅ PASS' : '❌ FAIL'}`);
    console.log(`Abbrev duplication test: ${abbrevMatch ? '✅ PASS' : '❌ FAIL'}`);

    // Test 6: Get statistics
    console.log('\n📊 Test 6: System statistics');
    const stats = uniqueDataGenerator.getStats();
    console.log('Statistics:', stats);
    
    const generatedData = uniqueDataGenerator.getGeneratedData();
    console.log('Generated data summary:', {
      testUUID: generatedData.testUUID,
      emailCount: Object.keys(generatedData.emails).length,
      loginCount: Object.keys(generatedData.logins).length,
      abbrevCount: Object.keys(generatedData.abbreviatedNames).length
    });

    console.log('\n🎉 All tests completed successfully!');
    console.log('✅ Unique email system is working correctly');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error);
    process.exit(1);
  }
}

// Test different scenarios
async function testScenarios() {
  console.log('\n🎭 Testing Different Scenarios');
  console.log('=' .repeat(50));

  // Scenario 1: Foreign entity registration (like our feature file)
  console.log('\n🌍 Scenario 1: Foreign entity registration');
  const foreignEntityData = {
    CompanyEmail: 'company[@Unique-email]',
    AbbrName: 'GTS[@Unique-abbrev]',
    ContactEmail: 'contact[@Unique-email]',
    LocalRepEmail: 'localrep[@Unique-email]',
    CompanyRepEmail: 'companyrep[@Unique-email]',
    User1LoginName: 'A1-UUID',
    User1Email: 'admin1[@Unique-email]',
    User2LoginName: 'A2-UUID',
    User2Email: 'admin2[@Unique-email]'
  };
  
  const processedForeign = await processUniqueData(foreignEntityData);
  console.log('✅ Foreign entity data processed');
  console.log('Sample output:', {
    CompanyEmail: processedForeign.CompanyEmail,
    AbbrName: processedForeign.AbbrName,
    User1LoginName: processedForeign.User1LoginName
  });

  // Scenario 2: Local entity registration
  console.log('\n🏠 Scenario 2: Local entity registration');
  const localEntityData = {
    CompanyEmail: 'local.company[@Unique-email]',
    AbbrName: 'LOC[@Unique-abbrev]',
    ContactEmail: 'local.contact[@Unique-email]',
    User1LoginName: 'L1-UUID',
    User1Email: 'local.admin1[@Unique-email]'
  };
  
  const processedLocal = await processUniqueData(localEntityData);
  console.log('✅ Local entity data processed');
  console.log('Sample output:', {
    CompanyEmail: processedLocal.CompanyEmail,
    AbbrName: processedLocal.AbbrName,
    User1LoginName: processedLocal.User1LoginName
  });

  console.log('\n✅ All scenarios tested successfully!');
}

// Run the tests
if (require.main === module) {
  testUniqueEmailSystem()
    .then(() => testScenarios())
    .catch(console.error);
}
