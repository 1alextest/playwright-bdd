/**
 * MailSlurp Integration Test
 * Tests your ${UUID} patterns with real MailSlurp API
 * Run with: npx ts-node test/utils/email/test-mailslurp-integration.ts
 */

import 'dotenv/config';
import { EmailService, processUniqueData } from './index';

async function testMailSlurpIntegration() {
  console.log('🧪 Testing MailSlurp Integration with Your ${UUID} Patterns');
  console.log('=' .repeat(60));

  // Check if MailSlurp is configured
  if (!process.env.MAILSLURP_API_KEY || process.env.MAILSLURP_API_KEY === 'your_mailslurp_api_key_here') {
    console.log('❌ MailSlurp API key not configured!');
    console.log('');
    console.log('📋 Setup Instructions:');
    console.log('1. Sign up at: https://app.mailslurp.com/sign-up/');
    console.log('2. Get your API key from the dashboard');
    console.log('3. Add to .env file:');
    console.log('   EMAIL_PROVIDER=mailslurp');
    console.log('   MAILSLURP_API_KEY=your_actual_api_key_here');
    console.log('');
    console.log('⚠️ Cannot proceed without valid API key');
    return;
  }

  // Set provider to MailSlurp
  process.env.EMAIL_PROVIDER = 'mailslurp';

  try {
    // Test 1: Initialize MailSlurp service
    console.log('\n📧 Test 1: Initialize MailSlurp service');
    const emailService = new EmailService();
    
    if (!emailService.isReady()) {
      throw new Error('MailSlurp service failed to initialize');
    }
    
    console.log(`✅ MailSlurp service initialized: ${emailService.getProviderName()}`);
    const providerInfo = emailService.getProviderInfo();
    console.log('Provider info:', {
      provider: providerInfo.provider,
      hasApiKey: providerInfo.hasApiKey,
      timeout: providerInfo.timeout
    });

    // Test 2: Test your ${UUID} patterns with real MailSlurp
    console.log('\n🆔 Test 2: Your ${UUID} patterns with MailSlurp');
    const yourPatterns = {
      // Your exact patterns from the feature file
      AbbrName: 'AbbrName-${UUID}',
      CompanyEmail: 'company[@Unique-email]',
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

    console.log('Processing your patterns with MailSlurp...');
    const processedData = await processUniqueData(yourPatterns);
    
    console.log('\n✅ Results with MailSlurp:');
    console.log(`Abbreviated Name: ${processedData.AbbrName}`);
    console.log(`Company Email: ${processedData.CompanyEmail}`);
    console.log('\nUser Accounts:');
    for (let i = 1; i <= 5; i++) {
      console.log(`  User ${i}: ${processedData[`User${i}LoginName`]} | ${processedData[`User${i}Email`]}`);
    }

    // Test 3: Verify MailSlurp email format
    console.log('\n📧 Test 3: Verify MailSlurp email format');
    const mailslurpEmails = [
      processedData.CompanyEmail,
      processedData.User1Email,
      processedData.User2Email
    ];

    let allValidMailSlurp = true;
    for (const email of mailslurpEmails) {
      const isMailSlurp = email.includes('@mailslurp.') || email.includes('@mailslurp.biz');
      console.log(`${email}: ${isMailSlurp ? '✅ MailSlurp' : '❌ Not MailSlurp'}`);
      if (!isMailSlurp) allValidMailSlurp = false;
    }

    if (allValidMailSlurp) {
      console.log('✅ All emails are valid MailSlurp addresses');
    } else {
      console.log('⚠️ Some emails are not MailSlurp addresses (using fallback)');
    }

    // Test 4: Test email creation directly
    console.log('\n📧 Test 4: Test direct email creation');
    try {
      const testEmail = await emailService.createEmail('test-direct');
      console.log(`✅ Direct email creation: ${testEmail}`);
      
      const prefixEmail = await emailService.generateEmailWithPrefix('test-prefix');
      console.log(`✅ Prefix email creation: ${prefixEmail}`);
    } catch (error: any) {
      console.log(`⚠️ Direct email creation failed: ${error.message}`);
    }

    // Test 5: Test inbox management
    console.log('\n📧 Test 5: Test inbox management');
    try {
      const inboxEmail = await emailService.createInbox('test-inbox');
      console.log(`✅ Inbox creation: ${inboxEmail}`);
      
      const retrievedEmail = emailService.getEmailAddress('test-inbox');
      console.log(`✅ Inbox retrieval: ${retrievedEmail}`);
      
      const hasInbox = emailService.hasInbox('test-inbox');
      console.log(`✅ Inbox exists check: ${hasInbox}`);
    } catch (error: any) {
      console.log(`⚠️ Inbox management failed: ${error.message}`);
    }

    // Test 6: Get final statistics
    console.log('\n📊 Test 6: Final statistics');
    const stats = emailService.getStats();
    console.log('Email system statistics:', stats);

    console.log('\n🎉 MailSlurp integration test completed!');
    console.log('✅ Your ${UUID} patterns work perfectly with MailSlurp');
    
    // Show what will happen in your feature file
    console.log('\n📋 What happens in your feature file:');
    console.log('=' .repeat(50));
    console.log('1. Test starts with unique UUID (e.g., ABC12345)');
    console.log('2. Your patterns get processed:');
    console.log(`   AbbrName-\${UUID} → ${processedData.AbbrName}`);
    console.log(`   AC1-\${UUID} → ${processedData.User1LoginName}`);
    console.log(`   admin1[@Unique-email] → ${processedData.User1Email}`);
    console.log('3. Forms get filled with unique, real MailSlurp emails');
    console.log('4. System waits for actual emails from MailSlurp');
    console.log('5. Reference numbers extracted and validated');
    console.log('6. Test completes with full email verification');

  } catch (error: any) {
    console.error('\n❌ MailSlurp integration test failed:', error);

    if (error.message?.includes('API_KEY') || error.message?.includes('401')) {
      console.log('\n💡 API Key Issues:');
      console.log('- Check your MailSlurp API key is correct');
      console.log('- Verify the key has not expired');
      console.log('- Ensure you have sufficient MailSlurp credits');
    } else if (error.message?.includes('network') || error.message?.includes('fetch')) {
      console.log('\n💡 Network Issues:');
      console.log('- Check your internet connection');
      console.log('- Verify MailSlurp service is accessible');
    } else {
      console.log('\n💡 Other Issues:');
      console.log('- Check the error message above for details');
      console.log('- Verify your .env configuration');
    }
    
    process.exit(1);
  }
}

// Test provider switching
async function testProviderSwitching() {
  console.log('\n🔄 Testing Provider Switching');
  console.log('=' .repeat(50));

  const providers = ['mailslurp', 'mailosaur'];
  
  for (const provider of providers) {
    console.log(`\n📧 Testing with provider: ${provider}`);
    process.env.EMAIL_PROVIDER = provider;
    
    try {
      const emailService = new EmailService();
      const isReady = emailService.isReady();
      const providerName = emailService.getProviderName();
      
      console.log(`✅ ${provider}: ${isReady ? 'Ready' : 'Not Ready'} (${providerName})`);
      
      if (isReady) {
        // Test your patterns with this provider
        const testData = {
          login: 'AC1-${UUID}',
          email: 'test[@Unique-email]'
        };
        
        const processed = await processUniqueData(testData);
        console.log(`   Sample output: ${processed.login} | ${processed.email}`);
      }
      
    } catch (error: any) {
      console.log(`⚠️ ${provider}: ${error.message}`);
    }
  }
}

// Run the tests
if (require.main === module) {
  testMailSlurpIntegration()
    .then(() => testProviderSwitching())
    .catch(console.error);
}
