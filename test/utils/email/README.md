# Email Testing System with UUID Patterns

## 🎯 Overview

This system provides unique data generation for Playwright BDD tests using UUID-based patterns and real email providers.

## 🆔 Your UUID Patterns

### Supported Patterns:
- `${UUID}` - Replaced with unique 8-character UUID per test run
- `[@Unique-email]` - Replaced with real email addresses from providers

### Examples:
```
AbbrName-${UUID} → AbbrName-94EDE536
AC1-${UUID} → AC1-94EDE536
AC2-${UUID} → AC2-94EDE536
company[@Unique-email] → real.email@mailslurp.biz
admin1[@Unique-email] → another.email@mailslurp.biz
```

## 📧 Email Providers

### MailSlurp (Default)
- **Format**: `uuid-based@mailslurp.biz`
- **Features**: Auto-cleanup, dynamic inboxes
- **Configuration**: `EMAIL_PROVIDER=mailslurp`

### Mailosaur (Alternative)
- **Format**: `descriptive.prefix@server.mailosaur.net`
- **Features**: Persistent storage, readable addresses
- **Configuration**: `EMAIL_PROVIDER=mailosaur`

### MailHog (Local Development)
- **Format**: `anything@localhost`
- **Features**: Local testing, no external dependencies
- **Configuration**: `EMAIL_PROVIDER=mailhog`

## 🔧 Configuration

### Environment Variables (.env):
```bash
# Email Provider (mailslurp, mailosaur, mailhog)
EMAIL_PROVIDER=mailslurp

# MailSlurp Configuration
MAILSLURP_API_KEY=your_api_key_here

# Mailosaur Configuration  
MAILOSAUR_API_KEY=your_api_key_here
MAILOSAUR_SERVER_ID=your_server_id
MAILOSAUR_SERVER_DOMAIN=mailosaur.net

# MailHog Configuration
MAILHOG_URL=http://localhost:8025

# Email Settings
EMAIL_TIMEOUT=180000
EMAIL_RETRIES=3
EMAIL_CLEANUP=false
```

## 🎭 Usage in Feature Files

### Feature File Example:
```gherkin
Scenario: Foreign Entity Registration
  Given I have the following member details:
    | AbbrName     | AbbrName-${UUID}        |
    | CompanyEmail | company[@Unique-email]  |
  And I have the following user accounts:
    | User1LoginName | AC1-${UUID}             |
    | User1Email     | admin1[@Unique-email]   |
    | User2LoginName | AC2-${UUID}             |
    | User2Email     | admin2[@Unique-email]   |
```

### Processed Result:
```
AbbrName: AbbrName-94EDE536
CompanyEmail: b19a318a-bccd-4f8a-98ba-26c46b8bf0f0@mailslurp.biz
User1LoginName: AC1-94EDE536
User1Email: 699e4e0e-9cc1-4187-be7b-10b7f4f8eb50@mailslurp.biz
User2LoginName: AC2-94EDE536
User2Email: fad759ab-88ef-4020-b240-0e3de4648deb@mailslurp.biz
```

## 🧪 Testing Commands

### Test UUID Patterns:
```bash
npm run test:uuid:patterns
```

### Test Email Integration:
```bash
npm run test:email:integration
```

### Test Unique Data System:
```bash
npm run test:email:unique
```

## 🎯 Key Benefits

### ✅ No More Validation Conflicts:
- **Unique Emails**: Every test gets different email addresses
- **Unique Logins**: UUID-based login names prevent duplicates
- **Unique Company Names**: Abbreviated names are unique per test

### ✅ Real Email Verification:
- **Actual Inboxes**: Real email addresses that receive emails
- **Reference Number Extraction**: System waits for and processes real emails
- **Email-Page Validation**: Compares reference numbers from page vs email

### ✅ Consistent Naming:
- **Same UUID**: All elements in one test use the same UUID
- **Descriptive Patterns**: `AC1`, `AC2` clearly indicate admin accounts
- **Scalable System**: Easy to add more users or patterns

## 🔄 How It Works

### 1. Test Initialization:
- Generate unique UUID per test run (e.g., `94EDE536`)
- Initialize email provider (MailSlurp/Mailosaur/MailHog)

### 2. Pattern Processing:
- Replace `${UUID}` with test UUID
- Replace `[@Unique-email]` with real email addresses
- Cache results for consistency within test

### 3. Form Filling:
- Use processed unique data in forms
- No validation conflicts due to uniqueness

### 4. Email Verification:
- System sends emails to real addresses
- Wait for emails to arrive
- Extract reference numbers from email content
- Validate against page data

### 5. Test Completion:
- All data is unique and verified
- No cleanup needed (providers handle it)

## 🎉 Production Ready

Your system now supports:
- ✅ **Multiple Email Providers**: MailSlurp, Mailosaur, MailHog
- ✅ **Your UUID Patterns**: `${UUID}` syntax working perfectly
- ✅ **Real Email Verification**: Full email workflow testing
- ✅ **Zero Conflicts**: Unique data every test run
- ✅ **Scalable Architecture**: Easy to extend and maintain

## 🚀 Ready to Run

Your foreign entity feature file is ready to run with:
```bash
npm run bdd:membership
```

The system will automatically:
1. Generate unique UUIDs for each test
2. Create real email addresses from your chosen provider
3. Fill forms with unique data
4. Wait for actual emails
5. Extract and validate reference numbers
6. Complete full email verification workflow
