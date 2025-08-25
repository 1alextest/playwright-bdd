# Email System - Complete Guide

## 🚀 Quick Start

```bash
# 1. Set your email provider
EMAIL_PROVIDER=mailslurp  # or mailosaur, mailhog

# 2. Add API key to .env
MAILSLURP_API_KEY=your_key_here

# 3. Test the setup
npm run test:email

# 4. Use in your tests
import { generateEmailWithPrefix, getJDXPReferenceNumber } from '../../../utils/email';
```

# Email Provider Comparison & Selection Guide

## 🎯 Quick Provider Selection

| Environment | Recommended Provider | Why |
|-------------|---------------------|-----|
| **Local Development** | MailHog | Free, fast, no external dependencies |
| **Testing/CI** | MailSlurp | Reliable, auto-cleanup, cost-effective |
| **Staging** | Mailosaur | Stable, persistent, production-like |
| **Production Tests** | Mailosaur | Most reliable, proven track record |

## 📧 Available Providers

### 1. MailSlurp (Default) ⭐
- **Best for**: CI/CD, dynamic testing, auto-cleanup
- **Pros**:
  - Dynamic inboxes with auto-expiry (1 hour)
  - Multiple domains available
  - Excellent API reliability
  - Auto-cleanup saves costs
  - Real email addresses
- **Cons**:
  - Per-inbox pricing
  - Requires internet connection
- **Configuration**:
  ```bash
  EMAIL_PROVIDER=mailslurp
  MAILSLURP_API_KEY=your_api_key_here
  ```
- **Cost**: ~$0.01 per inbox (with auto-cleanup)

### 2. Mailosaur (Your Proven Implementation) 🏆
- **Best for**: Stable testing, production-like scenarios
- **Pros**:
  - Server-based architecture
  - Persistent emails (don't expire)
  - Proven patterns from your implementation
  - Fixed domain for consistency
  - Real email addresses
- **Cons**:
  - Manual cleanup required
  - Server-based pricing
- **Configuration**:
  ```bash
  EMAIL_PROVIDER=mailosaur
  MAILOSAUR_API_KEY=your_api_key_here
  MAILOSAUR_SERVER_ID=lenzmjvj
  MAILOSAUR_SERVER_DOMAIN=mailosaur.net
  ```
- **Cost**: Server-based pricing

### 3. MailHog (Local Development) 🚀
- **Best for**: Local development, no external dependencies
- **Pros**:
  - Completely free
  - Local SMTP server
  - Fast email delivery
  - No API keys needed
  - Perfect for development
- **Cons**:
  - Local only (no real emails)
  - Requires MailHog installation
  - Not suitable for CI/CD
- **Configuration**:
  ```bash
  EMAIL_PROVIDER=mailhog
  MAILHOG_URL=http://localhost:8025
  ```
- **Cost**: Free

## 🔄 Provider Switching

### Environment Variables
```bash
# Switch providers instantly
EMAIL_PROVIDER=mailslurp    # Use MailSlurp
EMAIL_PROVIDER=mailosaur   # Use Mailosaur
EMAIL_PROVIDER=mailhog     # Use MailHog
```

### Environment-Based Selection
```bash
# .env.development
EMAIL_PROVIDER=mailhog
MAILHOG_URL=http://localhost:8025

# .env.test
EMAIL_PROVIDER=mailslurp
MAILSLURP_API_KEY=your_key

# .env.staging
EMAIL_PROVIDER=mailosaur
MAILOSAUR_API_KEY=your_key
MAILOSAUR_SERVER_ID=your_server

# .env.production
EMAIL_PROVIDER=mailosaur
MAILOSAUR_API_KEY=your_prod_key
MAILOSAUR_SERVER_ID=your_prod_server
```

## 🔧 Usage Examples

### Same Interface, All Providers
```typescript
import { EmailService } from '../utils/email';

// Works with ANY provider - no code changes needed!
const emailService = new EmailService();
const email = await emailService.createEmail('john.smith');
const refNumber = await emailService.getJDXPReferenceNumber(email);
const password = await emailService.getWelcomeEmailPassword(email);
```

### Universal Helper Methods
```typescript
import {
  generateEmailWithPrefix,
  getJDXPReferenceNumber,
  getWelcomeEmailPassword,
  setupMembershipEmails
} from '../utils/email';

// These work identically with all three providers
const email = await generateEmailWithPrefix('company.rep');
const refNumber = await getJDXPReferenceNumber(email, 120000);
const password = await getWelcomeEmailPassword(email, 60000);

// Setup standard membership emails
const emails = await setupMembershipEmails();
// Returns: CompanyRepEmail, firstAdmin, secondAdmin, etc.
```

### Feature File Placeholders (All Providers)
```gherkin
# Same placeholders work with any provider
| Field Name    | Value              |
| Email Address | <CompanyRepEmail>  |
| Admin 1 Email | <firstAdmin>       |
| Admin 2 Email | <secondAdmin>      |
```

## Migration Guide

### From Hardcoded Emails
```typescript
// Before
const email = 'john.smith123@test.com';

// After
const email = await generateEmailWithPrefix('john.smith');
```

### From Your Mailosaur Implementation
```typescript
// Your existing code works as-is!
const email = await generateEmailAddressWithPrefix('company.rep');
const refNumber = await getJDXPReferenceNumber(email, 120000);
const password = await getWelcomeEmailPassword(email, 60000);
```

## 🧪 Testing & Validation

### Test All Providers
```bash
# Test all configured providers
npm run test:email:providers

# Test basic email functionality
npm run test:email
```

### Verify Provider Setup
```typescript
import { EmailService } from '../utils/email';

const emailService = new EmailService();
console.log('Provider:', emailService.getProviderName());
console.log('Config:', emailService.getProviderInfo());
console.log('Ready:', emailService.isReady());
```

## 🚀 Setup Instructions

### MailSlurp Setup
1. Sign up at https://app.mailslurp.com/sign-up/
2. Get your API key from the dashboard
3. Add to .env: `MAILSLURP_API_KEY=your_key_here`

### Mailosaur Setup
1. Sign up at https://mailosaur.com/app/
2. Create a server and get server ID
3. Add to .env:
   ```bash
   MAILOSAUR_API_KEY=your_key_here
   MAILOSAUR_SERVER_ID=your_server_id
   ```

### MailHog Setup
1. Install MailHog: `brew install mailhog` (Mac) or download binary
2. Run: `mailhog`
3. Add to .env: `MAILHOG_URL=http://localhost:8025`

## 🎯 Recommendations

| Scenario | Provider | Reason |
|----------|----------|---------|
| **Local Development** | MailHog | Free, fast, no setup |
| **Unit Testing** | MailSlurp | Reliable, auto-cleanup |
| **Integration Testing** | MailSlurp | Real emails, cost-effective |
| **CI/CD Pipeline** | MailSlurp | Stable, auto-cleanup |
| **Staging Environment** | Mailosaur | Persistent, production-like |
| **Production Testing** | Mailosaur | Most reliable, proven |
| **Load Testing** | MailHog | No external dependencies |

## 🔧 Troubleshooting

### Provider Not Working?
```bash
# Check configuration
npm run test:email:providers

# Test specific provider
EMAIL_PROVIDER=mailslurp npm run test:email
EMAIL_PROVIDER=mailosaur npm run test:email
EMAIL_PROVIDER=mailhog npm run test:email
```

### Common Issues
- **MailSlurp**: Check API key validity
- **Mailosaur**: Verify server ID and domain
- **MailHog**: Ensure MailHog is running locally

### Fallback Strategy
If a provider fails, the system gracefully falls back to mock data, ensuring tests continue running.
