# Email Length Constraints System

## Overview

The email generation system now supports configurable length constraints to handle database field limitations and ensure compatibility across different environments. This system prevents database constraint violations while maintaining email uniqueness and readability.

## Configuration

### Environment Variables

Set these environment variables to configure email length constraints:

```bash
# Maximum email length (default: 50 characters for database compatibility)
EMAIL_MAX_LENGTH=50

# Minimum email length (default: 10 characters for basic validation)
EMAIL_MIN_LENGTH=10

# Enable/disable constraint enforcement (default: true)
EMAIL_ENFORCE_CONSTRAINTS=true

# Truncation strategy: 'compress', 'truncate', or 'error' (default: 'compress')
EMAIL_TRUNCATION_STRATEGY=compress

# Preserve uniqueness when applying constraints (default: true)
EMAIL_PRESERVE_UNIQUENESS=true
```

### Configuration File

The constraints are defined in `email.config.ts`:

```typescript
export const DEFAULT_EMAIL_CONSTRAINTS: EmailLengthConstraints = {
  maxEmailLength: parseInt(process.env.EMAIL_MAX_LENGTH || '50'),
  minEmailLength: parseInt(process.env.EMAIL_MIN_LENGTH || '10'),
  enforceConstraints: process.env.EMAIL_ENFORCE_CONSTRAINTS !== 'false',
  truncationStrategy: (process.env.EMAIL_TRUNCATION_STRATEGY as any) || 'compress',
  preserveUniqueness: process.env.EMAIL_PRESERVE_UNIQUENESS !== 'false'
};
```

## Usage Examples

### Basic Usage with Default Constraints

```typescript
import { EmailService } from './email.service';

const emailService = new EmailService();

// Creates email with default 50-character limit
const email = await emailService.createDatabaseCompatibleEmail('testuser');
console.log(email); // testuser123456@domain.com (≤50 chars)
```

### Custom Constraints

```typescript
// Create email with specific length limit
const shortEmail = await emailService.createTestEmail('longbasename', 30);

// Create email with custom options
const email = await emailService.createEmail('basename', {
  maxLength: 40,
  minLength: 15,
  enforceConstraints: true,
  truncationStrategy: 'compress',
  preserveUniqueness: true
});
```

### Direct Provider Usage

```typescript
import { MailosaurProvider } from './providers/mailosaur.provider';

const provider = new MailosaurProvider(apiKey, serverId, domain);

// Generate constrained email
const email = await provider.generateConstrainedEmail('testuser', {
  maxEmailLength: 50,
  minEmailLength: 10,
  enforceConstraints: true,
  truncationStrategy: 'compress',
  preserveUniqueness: true
});
```

## Truncation Strategies

### 1. Compress (Default)
- Intelligently removes unnecessary characters
- Preserves meaningful parts and unique identifiers
- Best for maintaining readability

```typescript
// Input:  'very-long-test-user-name-1234567890.random@domain.com' (55 chars)
// Output: 'verylong1234567890@domain.com' (30 chars)
```

### 2. Truncate
- Simple truncation from the end
- Preserves unique suffix if `preserveUniqueness: true`

```typescript
// Input:  'very-long-test-user-name-1234567890.random@domain.com' (55 chars)
// Output: 'very-long-test-user-name-1234@domain.com' (40 chars)
```

### 3. Error
- Throws an error if email exceeds maximum length
- Useful for strict validation scenarios

```typescript
// Throws: "Email length 55 exceeds maximum allowed length 50"
```

## Integration with Test Framework

### Step Definitions

The email placeholders in feature files automatically use the constraint system:

```gherkin
# Feature file
When I fill in the email field with "[@Unique-email]"
```

```typescript
// Step definition automatically applies constraints
const email = await emailService.createDatabaseCompatibleEmail('unique');
```

### Page Objects

```typescript
class MemberDetailsPage {
  async fillEmail(placeholder: string) {
    if (placeholder === '[@Unique-email]') {
      // Automatically creates 50-character limited email
      const email = await this.emailService.createDatabaseCompatibleEmail('member');
      await this.emailField.fill(email);
    }
  }
}
```

## Validation and Testing

### Length Validation

```typescript
// Validate email length
const isValid = emailService.validateEmailLength(email, {
  maxEmailLength: 50,
  minEmailLength: 10,
  enforceConstraints: true,
  truncationStrategy: 'compress',
  preserveUniqueness: true
});
```

### Negative Testing

```typescript
// Test with invalid length constraints
try {
  await emailService.createEmail('test', {
    maxLength: 5, // Too short for any valid email
    enforceConstraints: true,
    truncationStrategy: 'error'
  });
} catch (error) {
  console.log('Expected error:', error.message);
}
```

## Provider Compatibility

All email providers support the constraint system:

- **MailSlurp**: Applies constraints to logical keys before inbox creation
- **Mailosaur**: Uses constraint-aware email generation
- **MailHog**: Supports local development with constraints

## Migration Guide

### Existing Tests

Existing tests continue to work without changes. To enable constraints:

1. Set environment variables
2. Update email creation calls to use constraint-aware methods
3. Test with new length limits

### Database Schema Changes

When database email field length changes:

1. Update `EMAIL_MAX_LENGTH` environment variable
2. Restart test suite
3. All new emails will use the new constraint

## Troubleshooting

### Common Issues

1. **Email too long**: Check `EMAIL_MAX_LENGTH` setting
2. **Uniqueness lost**: Ensure `EMAIL_PRESERVE_UNIQUENESS=true`
3. **Invalid emails**: Verify `EMAIL_MIN_LENGTH` is reasonable (≥10)

### Debug Logging

Enable detailed logging to see constraint application:

```typescript
// Logs show constraint application
// 🔍 Generated constrained email: test123@domain.com (length: 20/50)
```

## Best Practices

1. **Use environment variables** for configuration
2. **Test with realistic constraints** (50 characters for database compatibility)
3. **Preserve uniqueness** in test environments
4. **Use 'compress' strategy** for best readability
5. **Validate constraints** in CI/CD pipelines

## Future Enhancements

- Dynamic constraint detection from database schema
- Provider-specific optimization strategies
- Advanced compression algorithms
- Integration with database migration tools
