const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/commands.js',

    // Timeout settings
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 100000,

    // Screenshots & video
    video: true,
    screenshotOnRunFailure: true,
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',

    // Base URL (dynamic via Cypress.env)
    baseUrl: 'https://icqa.intellixcore.one',

    setupNodeEvents(on, config) {
      // you can add Node tasks here if needed
      return config;
    },
  },

  // Reporter settings
  reporter: process.env.CI
    ? [
        ['./cypress/Utils/yourReporter.js'],
        ['junit', { outputFile: 'results.xml' }],
        ['html', { open: 'never' }],
      ]
    : 'html',

  retries: process.env.CI ? 0 : 0,

  // Environment variables
  env: {
    EnvName: 'qa', // default environment
    qa_BaseURL: 'https://icqa.intellixcore.one',
    prod_BaseURL: 'https://ic.intellixcore.one',
    qa_UserName: 'talha.sharif@Intellixcore.com',
    qa_Password: 'Talha3367#',
    prod_UserName: '',
    prod_Password: 'Talha3367#',
  },

  chromeWebSecurity: false, // if needed for cross-domain
});
