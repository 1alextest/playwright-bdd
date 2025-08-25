import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config({ path: '../../../.env' });

/**
 * Playwright BDD Configuration for Membership Module
 * Isolated configuration for membership testing
 */
const testDir = defineBddConfig({
  paths: ['./features/*.feature'],
  require: [
    './steps/0-email-setup-steps.ts',  // Email system setup (must be first)
    './steps/*-steps.ts',
    './fixtures/membership.fixtures.ts',
    '../1-shared/hompage/homepage-steps.ts',  // General homepage steps
    '../1-shared/hompage/homepage-navigate-to-membership-request-steps.ts',  // Membership navigation
    '../1-shared/hompage/homepage-navigate-to-login-page-steps.ts'  // Login navigation
  ],
});

export default defineConfig({
  testDir,
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  
  /* Opt out of parallel tests on CI. Use 1 worker by default to avoid multiple browser instances */
  workers: 1,
  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', {
      open: 'never',
      outputFolder: '../../../test-results/membership-playwright-report'
    }],
    ['json', {
      outputFile: '../../../test-results/membership-results.json'
    }],
    ['junit', {
      outputFile: '../../../test-results/membership-results.xml'
    }]
  ],

  /* Shared settings for all the projects below. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: process.env.BASE_URL || 'https://jdxp.nginxdev.egovja.com/',

    /* Collect trace when retrying the failed test. */
    trace: 'on-first-retry',
    
    /* Take screenshot on failure */
    screenshot: 'only-on-failure',
    
    /* Record video on failure */
    video: 'retain-on-failure',
    
    /* Ignore HTTPS errors */
    ignoreHTTPSErrors: true,
    
    /* Viewport settings */
    viewport: { width: 1920, height: 1080 },
    
    /* Headless mode */
    headless: process.env.HEADLESS !== 'false',

    /* Page timeout for navigation and form submissions - REDUCED FOR SPEED */
    navigationTimeout: 30000, // 30 seconds for page navigation
    actionTimeout: 15000, // 15 seconds for individual actions
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'membership-chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--incognito', '--disable-web-security', '--disable-features=VizDisplayCompositor']
        }
      },
    },

    {
      name: 'membership-firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'membership-webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* Output directory for test results */
  outputDir: '../../../test-results/membership-outputs',
  
  /* Global timeout - REDUCED FOR SPEED */
  timeout: 180000, // 3 minutes

  /* Expect timeout - REDUCED FOR SPEED */
  expect: {
    timeout: 30000, // 30 seconds
  },
});
