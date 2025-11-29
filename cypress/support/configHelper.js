// Locators for SharePoint forms
export const sharePointFormElements = {
  outLookUserEmail: "//input[@type='email']",
  emailNextButton: "//input[@type='submit']",
  formUserId: "(//input[@placeholder='Enter your answer'])[1]",
  executionDate: "(//input[@placeholder='Enter your answer'])[2]",
  projectName: "(//input[@placeholder='Enter your answer'])[3]",
  totalTest: "(//input[@placeholder='Enter your answer'])[4]",
  passedTests: "(//input[@placeholder='Enter your answer'])[5]",
  failedTests: "(//input[@placeholder='Enter your answer'])[6]",
  suiteName: "(//input[@placeholder='Enter your answer'])[7]",
  skippedTests: "(//input[@placeholder='Enter your answer'])[8]",
  executionTime: "(//input[@placeholder='Enter your answer'])[9]",
  envName: "(//input[@placeholder='Enter your answer'])[10]",
  passPercentage: "(//input[@placeholder='Enter your answer'])[11]",
  submitButton: "//*[contains(text(),'Submit')]",
  reportSuccess: "//span[contains(text(), 'Your response was submitted.')]",
};

// Cypress-safe AppConfig
export const AppConfig = {
  EnvName: Cypress.env('EnvName') || 'qa',

  get BaseURL() {
    switch (this.EnvName.toLowerCase()) {
      case 'qa':
        return 'https://icqa.intellixcore.one/';
      case 'prod':
        return 'https://ic.intellixcore.one/';
      default:
        return '';
    }
  },

  get UserName() {
    switch (this.EnvName.toLowerCase()) {
      case 'qa':
        return 'talha.sharif@Intellixcore.com';
      case 'prod':
        return '';
      default:
        return '';
    }
  },

  get Password() {
    switch (this.EnvName.toLowerCase()) {
      case 'qa':
        return 'Talha3367#';
      case 'prod':
        return 'Talha3367#';
      default:
        return '';
    }
  },
};
