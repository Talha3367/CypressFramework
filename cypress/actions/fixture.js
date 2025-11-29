import ActionsHelper from '../actions/actionHelper.js';
import VerifyActions from '../actions/verifyActions.js';
import WebActions from '../Utils/WebActions.js';
import Screenshot from '../Utils/Screenshot.js';
import { AppConfig } from '../../cypress.config.js';


/**
 * beforeEach:
 * Runs before each test.
 * Navigates to the base URL configured in AppConfig.
 */
beforeEach(() => {
    Cypress.actionHelper = new ActionsHelper();
    Cypress.verification = new VerifyActions();
    Cypress.webAction = new WebActions();

    // Navigate to base URL
    cy.visit(AppConfig.BaseURL);
});

/**
 * afterEach:
 * Runs after every test.
 * Cypress does not expose "all pages" like Playwright's context.pages(),
 * but we keep your logic structure intact using test metadata.
 */
afterEach(function() {
    const testInfo = {
        title: this.currentTest.title,
        status: this.currentTest.state
    };

    // Cypress handles only the current browser page, not multiple pages.
    console.log(`Taking screenshot for test: "${testInfo.title}", status: ${testInfo.status}`);

    Screenshot.takeScreenshot(
        null,               // No Playwright page instance in Cypress
        `${testInfo.title}`, 
        testInfo.status,
        AppConfig.EnvName
    );
});
