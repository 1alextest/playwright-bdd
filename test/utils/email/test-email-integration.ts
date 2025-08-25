/**
 * Email Integration Test
 * Quick test to verify MailSlurp integration works
 * Run with: npx ts-node test/utils/email/test-email-integration.ts
 */

import 'dotenv/config';
import { inboxManager, emailHelper } from './index';

async function testEmailIntegration() {
  console.log('🧪 Testing MailSlurp integration...');
  
  try {
    // Test 1: Create inbox with logical key
    console.log('\n📧 Test 1: Creating inbox...');
    const email = await inboxManager.createInbox('TestUser');
    console.log(`✅ Created email: ${email}`);
    
    // Test 2: Check inbox exists
    console.log('\n🔍 Test 2: Checking inbox exists...');
    const hasInbox = inboxManager.hasInbox('TestUser');
    const inboxId = inboxManager.getInboxId('TestUser');
    console.log(`✅ Inbox exists: ${hasInbox}, ID: ${inboxId}`);
    
    // Test 3: Get statistics
    console.log('\n📊 Test 3: Getting statistics...');
    const stats = inboxManager.getStats();
    console.log(`✅ Stats:`, stats);
    
    // Test 4: Cleanup
    console.log('\n🗑️ Test 4: Cleaning up...');
    await inboxManager.cleanupAll();
    console.log('✅ Cleanup completed');
    
    console.log('\n🎉 All tests passed! MailSlurp integration is working.');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error);
    
    if (error.message?.includes('MAILSLURP_API_KEY')) {
      console.log('\n💡 Make sure to set MAILSLURP_API_KEY in your .env file');
    }
    
    process.exit(1);
  }
}

// Run the test
if (require.main === module) {
  testEmailIntegration();
}
