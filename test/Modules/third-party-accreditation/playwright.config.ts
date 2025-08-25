import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

/**
 * Playwright BDD Configuration for Third-Party Accreditation Module
 * Isolated configuration for accreditation testing
 */
const testDir = defineBddConfig({
  importTestFrom: './fixtures/accreditation.fixtures.ts',
  paths: ['./features/*.feature'],
  require: ['./steps/*.steps.ts'],
});

export default defineConfig({
  testDir,
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { 
      open: 'never', 
      outputFolder: '../../../test-results/accreditation-playwright-report' 
    }],
    ['json', { 
      outputFile: '../../../test-results/accreditation-results.json' 
    }],
    ['junit', { 
      outputFile: '../../../test-results/accreditation-results.xml' 
    }]
  ],

  /* Shared settings for all the projects below. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: process.env.BASE_URL || 'https://jdxp.appsqa.egovja.com',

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
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'accreditation-chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'accreditation-firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'accreditation-webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* Output directory for test results */
  outputDir: '../../../test-results/accreditation-outputs',
  
  /* Global timeout */
  timeout: 180000, // 3 minutes
  
  /* Expect timeout */
  expect: {
    timeout: 30000, // 30 seconds
  },
});
