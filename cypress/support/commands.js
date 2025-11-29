import WebActions from '../Utils/WebActions.js';
import ActionsHelper from '../actions/actionHelper.js';
import VerifyActions from '../actions/verifyActions.js';
import { loginPageLocators } from '../pom/locatorObjects.js';
import { AppConfig } from './configHelper.js';
import 'cypress-xpath';

// Login command
Cypress.Commands.add('logIn', (username = AppConfig.UserName, password = AppConfig.Password) => {
    const web = new WebActions();

    cy.visit(AppConfig.BaseURL);
    web.enterElementText(loginPageLocators.usernameField, username);
    web.enterElementText(loginPageLocators.passwordField, password);
    web.clickElement(loginPageLocators.signInButton);

    cy.url().should('include', '/dashboard');
});

// Attach helpers globally
Cypress.actionHelper = new ActionsHelper();
Cypress.verification = new VerifyActions();
