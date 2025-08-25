/**
 * Email Constraints System Test
 * Validates the configurable email length constraint functionality
 */

import { EmailService } from './email.service';
import { EmailConstraintUtils, DEFAULT_EMAIL_CONSTRAINTS } from './email.config';
import { MailosaurProvider } from './providers/mailosaur.provider';

async function testEmailConstraints() {
  console.log('🧪 Testing Email Constraints System...\n');

  // Test 1: Default constraints
  console.log('📋 Test 1: Default Constraints');
  console.log(`Max length: ${DEFAULT_EMAIL_CONSTRAINTS.maxEmailLength}`);
  console.log(`Min length: ${DEFAULT_EMAIL_CONSTRAINTS.minEmailLength}`);
  console.log(`Strategy: ${DEFAULT_EMAIL_CONSTRAINTS.truncationStrategy}\n`);

  // Test 2: Email validation
  console.log('📋 Test 2: Email Validation');
  const testEmails = [
    'short@test.com',
    'this-is-a-very-long-email-address-that-exceeds-fifty-characters@domain.com',
    'perfect-length-email@domain.com'
  ];

  for (const email of testEmails) {
    const isValid = EmailConstraintUtils.validateEmailLength(email);
    console.log(`${email} (${email.length} chars): ${isValid ? '✅ Valid' : '❌ Invalid'}`);
  }
  console.log();

  // Test 3: Constraint application
  console.log('📋 Test 3: Constraint Application');
  const longEmail = 'very-long-test-user-name-with-timestamp-1234567890@mailosaur.net';
  console.log(`Original: ${longEmail} (${longEmail.length} chars)`);

  const compressedEmail = EmailConstraintUtils.applyConstraints(longEmail, {
    ...DEFAULT_EMAIL_CONSTRAINTS,
    truncationStrategy: 'compress'
  });
  console.log(`Compressed: ${compressedEmail} (${compressedEmail.length} chars)`);

  const truncatedEmail = EmailConstraintUtils.applyConstraints(longEmail, {
    ...DEFAULT_EMAIL_CONSTRAINTS,
    truncationStrategy: 'truncate'
  });
  console.log(`Truncated: ${truncatedEmail} (${truncatedEmail.length} chars)\n`);

  // Test 4: Constrained email generation
  console.log('📋 Test 4: Constrained Email Generation');
  try {
    const constrainedEmail = EmailConstraintUtils.generateConstrainedEmail(
      'test-user-with-very-long-name',
      'mailosaur.net',
      DEFAULT_EMAIL_CONSTRAINTS
    );
    console.log(`Generated: ${constrainedEmail} (${constrainedEmail.length} chars)`);
    
    const isValidGenerated = EmailConstraintUtils.validateEmailLength(constrainedEmail);
    console.log(`Validation: ${isValidGenerated ? '✅ Valid' : '❌ Invalid'}\n`);
  } catch (error) {
    console.error(`❌ Generation failed: ${error}\n`);
  }

  // Test 5: EmailService integration
  console.log('📋 Test 5: EmailService Integration');
  try {
    const emailService = new EmailService();
    
    // Test database-compatible email creation
    console.log('Creating database-compatible email...');
    const dbEmail = await emailService.createDatabaseCompatibleEmail('test-user-long-name');
    console.log(`DB Email: ${dbEmail} (${dbEmail.length} chars)`);
    
    const isDbValid = emailService.validateEmailLength(dbEmail);
    console.log(`DB Validation: ${isDbValid ? '✅ Valid' : '❌ Invalid'}`);

    // Test custom length email
    console.log('\nCreating custom length email...');
    const customEmail = await emailService.createTestEmail('custom-test', 30);
    console.log(`Custom Email: ${customEmail} (${customEmail.length} chars)`);
    
    const isCustomValid = emailService.validateEmailLength(customEmail, {
      ...DEFAULT_EMAIL_CONSTRAINTS,
      maxEmailLength: 30
    });
    console.log(`Custom Validation: ${isCustomValid ? '✅ Valid' : '❌ Invalid'}\n`);

  } catch (error) {
    console.error(`❌ EmailService test failed: ${error}\n`);
  }

  // Test 6: Provider-specific testing
  console.log('📋 Test 6: Provider-Specific Testing');
  if (process.env.MAILOSAUR_API_KEY && process.env.MAILOSAUR_SERVER_ID) {
    try {
      const provider = new MailosaurProvider(
        process.env.MAILOSAUR_API_KEY,
        process.env.MAILOSAUR_SERVER_ID,
        process.env.MAILOSAUR_SERVER_DOMAIN || 'mailosaur.net'
      );

      const providerEmail = await provider.generateConstrainedEmail('provider-test', {
        maxEmailLength: 40,
        minEmailLength: 10,
        enforceConstraints: true,
        truncationStrategy: 'compress',
        preserveUniqueness: true
      });

      console.log(`Provider Email: ${providerEmail} (${providerEmail.length} chars)`);
      
      const isProviderValid = provider.validateEmailLength(providerEmail, {
        maxEmailLength: 40,
        minEmailLength: 10,
        enforceConstraints: true,
        truncationStrategy: 'compress',
        preserveUniqueness: true
      });
      console.log(`Provider Validation: ${isProviderValid ? '✅ Valid' : '❌ Invalid'}`);

    } catch (error) {
      console.error(`❌ Provider test failed: ${error}`);
    }
  } else {
    console.log('⚠️ Skipping provider test - Mailosaur credentials not available');
  }

  console.log('\n✅ Email Constraints System Test Complete!');
}

// Run tests if this file is executed directly
if (require.main === module) {
  testEmailConstraints().catch(console.error);
}

export { testEmailConstraints };
