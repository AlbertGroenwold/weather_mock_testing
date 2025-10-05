/**
 * Cucumber configuration for TypeScript tests
 */

const config = {
  // Feature files location
  features: ['bdd-scenarios.feature'],
  
  // Step definitions and support files
  require: [
    'tests/step-definitions/**/*.ts',
    'tests/support/**/*.ts'
  ],
  
  // TypeScript support
  requireModule: ['ts-node/register'],
  
  // Output formats
  format: [
    'pretty',
    'json:reports/cucumber-report.json',
    'html:reports/cucumber-report.html'
  ],
  
  // Parallel execution
  parallel: 1,
  
  // Retry failed scenarios
  retry: 1,
  
  // Tags for test organization
  tags: 'not @skip',
  
  // World parameters
  worldParameters: {
    apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000/api',
    timeout: 10000
  },
  
  // Timeout settings
  timeout: 30000
};

export default config;