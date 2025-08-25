import { defineConfig } from '@playwright/test';

/**
 * Root Playwright configuration
 * This is a minimal config to avoid conflicts with module-specific configs
 */
export default defineConfig({
  // Empty config - actual tests use module-specific configurations
  testDir: './test-placeholder',
  testMatch: /\.spec\.ts$/,
  reporter: 'list',
});
