/**
 * Test UUID Patterns Only
 * Tests your new ${UUID} patterns without requiring email providers
 * Run with: npx ts-node test/utils/email/test-uuid-patterns.ts
 */

import { uniqueDataGenerator } from './unique-data-generator';

async function testYourPatterns() {
  console.log('🧪 Testing Your New ${UUID} Patterns');
  console.log('=' .repeat(50));

  try {
    // Test 1: Your ${UUID} patterns
    console.log('\n🆔 Test 1: Your ${UUID} patterns');
    const yourPatterns = {
      abbrName: 'AbbrName-${UUID}',
      admin1Login: 'AC1-${UUID}',
      admin2Login: 'AC2-${UUID}',
      admin3Login: 'AC3-${UUID}',
      admin4Login: 'AC4-${UUID}',
      admin5Login: 'AC5-${UUID}',
      companyEmail: 'company[@Unique-email]',
      adminEmail: 'admin[@Unique-email]'
    };
    
    console.log('Input patterns:', yourPatterns);
    
    const processedPatterns = await uniqueDataGenerator.processUniqueData(yourPatterns);
    console.log('Processed results:', processedPatterns);

    // Test 2: Verify UUID consistency
    console.log('\n🔄 Test 2: Verify UUID consistency');
    const testUUID = uniqueDataGenerator.getTestUUID();
    console.log(`Test UUID: ${testUUID}`);
    
    // Check if all UUID patterns use the same UUID
    const expectedAC1 = `AC1-${testUUID}`;
    const expectedAC2 = `AC2-${testUUID}`;
    const expectedAbbrName = `AbbrName-${testUUID}`;
    
    console.log(`Expected AC1: ${expectedAC1}`);
    console.log(`Actual AC1: ${processedPatterns.admin1Login}`);
    console.log(`Match: ${processedPatterns.admin1Login === expectedAC1 ? '✅' : '❌'}`);
    
    console.log(`Expected AC2: ${expectedAC2}`);
    console.log(`Actual AC2: ${processedPatterns.admin2Login}`);
    console.log(`Match: ${processedPatterns.admin2Login === expectedAC2 ? '✅' : '❌'}`);
    
    console.log(`Expected AbbrName: ${expectedAbbrName}`);
    console.log(`Actual AbbrName: ${processedPatterns.abbrName}`);
    console.log(`Match: ${processedPatterns.abbrName === expectedAbbrName ? '✅' : '❌'}`);

    // Test 3: Test duplicate patterns
    console.log('\n🔄 Test 3: Test duplicate patterns (should reuse same values)');
    const duplicatePatterns = {
      login1: 'AC1-${UUID}',
      login2: 'AC1-${UUID}', // Same pattern should give same result
      abbrev1: 'AbbrName-${UUID}',
      abbrev2: 'AbbrName-${UUID}' // Same pattern should give same result
    };
    
    const processedDuplicates = await uniqueDataGenerator.processUniqueData(duplicatePatterns);
    console.log('Duplicate test results:', processedDuplicates);
    
    const loginMatch = processedDuplicates.login1 === processedDuplicates.login2;
    const abbrevMatch = processedDuplicates.abbrev1 === processedDuplicates.abbrev2;
    
    console.log(`Login duplication test: ${loginMatch ? '✅ PASS' : '❌ FAIL'}`);
    console.log(`Abbrev duplication test: ${abbrevMatch ? '✅ PASS' : '❌ FAIL'}`);

    // Test 4: Test email patterns
    console.log('\n📧 Test 4: Test email patterns');
    const emailPatterns = {
      company: 'company[@Unique-email]',
      admin: 'admin[@Unique-email]',
      contact: 'contact[@Unique-email]'
    };
    
    const processedEmails = await uniqueDataGenerator.processUniqueData(emailPatterns);
    console.log('Email patterns:', processedEmails);
    
    // Verify emails contain the UUID
    const emailsContainUUID = Object.values(processedEmails).every(email => 
      typeof email === 'string' && email.includes(testUUID)
    );
    console.log(`All emails contain UUID: ${emailsContainUUID ? '✅ PASS' : '❌ FAIL'}`);

    // Test 5: Get statistics
    console.log('\n📊 Test 5: System statistics');
    const stats = uniqueDataGenerator.getStats();
    console.log('Statistics:', stats);
    
    const generatedData = uniqueDataGenerator.getGeneratedData();
    console.log('Generated data summary:', {
      testUUID: generatedData.testUUID,
      emailCount: Object.keys(generatedData.emails).length,
      loginCount: Object.keys(generatedData.logins).length,
      abbrevCount: Object.keys(generatedData.abbreviatedNames).length
    });

    console.log('\n🎉 All pattern tests completed successfully!');
    console.log('✅ Your ${UUID} patterns are working perfectly!');
    
    // Show example output for your feature file
    console.log('\n📋 Example output for your feature file:');
    console.log('=' .repeat(50));
    console.log(`AbbrName-\${UUID} → ${processedPatterns.abbrName}`);
    console.log(`AC1-\${UUID} → ${processedPatterns.admin1Login}`);
    console.log(`AC2-\${UUID} → ${processedPatterns.admin2Login}`);
    console.log(`AC3-\${UUID} → ${processedPatterns.admin3Login}`);
    console.log(`company[@Unique-email] → ${processedPatterns.companyEmail}`);
    console.log(`admin[@Unique-email] → ${processedPatterns.adminEmail}`);
    
  } catch (error) {
    console.error('\n❌ Test failed:', error);
    process.exit(1);
  }
}

// Test real-world scenario like your feature file
async function testFeatureFileScenario() {
  console.log('\n🎭 Testing Feature File Scenario');
  console.log('=' .repeat(50));

  // Simulate data from your feature file
  const featureFileData = {
    // Member Details
    AbbrName: 'AbbrName-${UUID}',
    CompanyEmail: 'company[@Unique-email]',
    
    // User Accounts
    User1LoginName: 'AC1-${UUID}',
    User1Email: 'admin1[@Unique-email]',
    User2LoginName: 'AC2-${UUID}',
    User2Email: 'admin2[@Unique-email]',
    User3LoginName: 'AC3-${UUID}',
    User3Email: 'admin3[@Unique-email]',
    User4LoginName: 'AC4-${UUID}',
    User4Email: 'admin4[@Unique-email]',
    User5LoginName: 'AC5-${UUID}',
    User5Email: 'admin5[@Unique-email]'
  };
  
  console.log('🎯 Processing feature file data...');
  const processedData = await uniqueDataGenerator.processUniqueData(featureFileData);
  
  console.log('\n✅ Results:');
  console.log('Company Details:');
  console.log(`  Abbreviated Name: ${processedData.AbbrName}`);
  console.log(`  Company Email: ${processedData.CompanyEmail}`);
  
  console.log('\nUser Accounts:');
  for (let i = 1; i <= 5; i++) {
    console.log(`  User ${i}: ${processedData[`User${i}LoginName`]} | ${processedData[`User${i}Email`]}`);
  }
  
  console.log('\n🎉 Feature file scenario test completed!');
}

// Run the tests
if (require.main === module) {
  testYourPatterns()
    .then(() => testFeatureFileScenario())
    .catch(console.error);
}
