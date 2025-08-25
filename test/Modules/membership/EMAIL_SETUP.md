# Email Integration Setup Guide

## 🆔 NEW: Unique Email Tag System

### [@Unique-email] Tag Usage
Use `[@Unique-email]` anywhere in your feature files to generate unique emails:

```gherkin
| Email Address | company[@Unique-email] |
| Admin Email   | admin[@Unique-email]   |
```

### UUID-Based Login Names
Use `A1-UUID`, `A2-UUID`, etc. for unique login names:

```gherkin
| Login Name | A1-UUID |  # Becomes: A1-ABC12345
| Login Name | A2-UUID |  # Becomes: A2-ABC12345
```

### Unique Abbreviated Names
Use `[@Unique-abbrev]` for unique company abbreviations:

```gherkin
| Abbreviated Name | COMP[@Unique-abbrev] |  # Becomes: COMABC12
```

## 🚀 Quick Setup

### 1. Choose Your Email Provider

```bash
# Option 1: MailSlurp (Recommended for CI/CD)
EMAIL_PROVIDER=mailslurp
MAILSLURP_API_KEY=your_mailslurp_api_key_here

# Option 2: Mailosaur (Recommended for Staging)
EMAIL_PROVIDER=mailosaur
MAILOSAUR_API_KEY=your_mailosaur_api_key_here
MAILOSAUR_SERVER_ID=your_server_id

# Option 3: MailHog (Recommended for Local Development)
EMAIL_PROVIDER=mailhog
MAILHOG_URL=http://localhost:8025
```

### 2. Add to Your .env File

Copy your chosen configuration to the `.env` file in the project root.

### 3. Test the Setup

```bash
# Test email system
npm run test:email

# Run membership tests with email integration
npm run bdd:membership
```

## 📧 What's Integrated

### Feature Files
- ✅ Email placeholders: `<CompanyRepEmail>`, `<firstAdmin>`, `<secondAdmin>`, etc.
- ✅ Automatic email generation for each test run
- ✅ Unique emails prevent validation conflicts

### Step Definitions
- ✅ Automatic email placeholder processing in all form steps
- ✅ Email verification after form submission
- ✅ Reference number extraction and comparison
- ✅ Graceful fallbacks if email service unavailable

### Test Flow
1. **Setup**: Email system initializes before each test
2. **Form Filling**: Placeholders automatically replaced with real emails
3. **Submission**: Form submitted with unique email addresses
4. **Verification**: System waits for confirmation email
5. **Validation**: Reference numbers compared between page and email
6. **Cleanup**: Emails cleaned up after test completion

## 🔧 Email and Data Generation Options

### Option 1: [@Unique-email] Tags (Recommended)
| Usage | Example | Result |
|-------|---------|--------|
| `company[@Unique-email]` | Company email | `company.ABC12345@mailslurp.biz` |
| `admin[@Unique-email]` | Admin email | `admin.ABC12345@mailslurp.biz` |
| `user[@Unique-email]` | User email | `user.ABC12345@mailslurp.biz` |

### Option 2: UUID-Based Names
| Usage | Example | Result |
|-------|---------|--------|
| `A1-UUID` | Login name | `A1-ABC12345` |
| `A2-UUID` | Login name | `A2-ABC12345` |
| `COMP[@Unique-abbrev]` | Abbreviated name | `COMABC12` |

### Option 3: Traditional Placeholders (Still Supported)
| Placeholder | Purpose | Form Section |
|-------------|---------|--------------|
| `<CompanyRepEmail>` | Company representative | Member Details |
| `<primaryContact>` | Primary contact person | Primary Contact |
| `<localRep>` | Local representative | Local Representative |
| `<firstAdmin>` | First admin user | User Accounts |
| `<secondAdmin>` | Second admin user | User Accounts |

## 🎯 Benefits

### Before Integration
- ❌ Hardcoded emails caused validation conflicts
- ❌ Manual email checking required
- ❌ Tests failed due to duplicate email addresses
- ❌ No reference number validation

### After Integration
- ✅ Unique emails generated automatically
- ✅ Automatic email verification
- ✅ Reference number validation
- ✅ No more validation conflicts
- ✅ Tests run reliably in parallel

## 🚨 Troubleshooting

### Email Service Not Working?
```bash
# Check configuration
npm run test:email

# Tests will continue with fallback values
# Look for these messages in console:
# ⚠️ Email service not available - using fallback values
```

### Reference Number Not Matching?
- Email delivery might be delayed
- Tests continue even if email verification fails
- Check console for detailed logging

### Provider-Specific Issues
- **MailSlurp**: Check API key validity
- **Mailosaur**: Verify server ID and domain
- **MailHog**: Ensure MailHog is running locally

## 📊 Monitoring

The system provides detailed logging:
- 📧 Email creation and processing
- 🔍 Reference number extraction
- ✅ Verification success/failure
- 📊 Email statistics and cleanup

All email operations are logged to console for debugging.
