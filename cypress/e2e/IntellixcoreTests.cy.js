import { patternPageLocators, homePageLocators, XAgentsPageLocators } from '../pom/locatorObjects.js';
import { ActionTypes, AssertionType } from '../Utils/actions.js';
import { patternNames } from '../basic/verifyHelper.js';
import { AppConfig } from '../support/configHelper.js';

describe('All Tests', () => {
  it('TC01 - Login user & verify homepage', () => {
    cy.logIn();
    Cypress.verification.verifyActions(homePageLocators.homePageLogo, AssertionType.DISPLAYED);
  });

  it('TC02 - Verify Patterns Page Contains All Pattern Cards', () => {
    cy.logIn();
    Cypress.verification.verifyActions(homePageLocators.homePageLogo, AssertionType.DISPLAYED);
    Cypress.actionHelper.actionMethod(ActionTypes.CLICK, homePageLocators.patternsButton);

    for (const name of patternNames) {
      Cypress.verification.verifyActions(`//p[normalize-space()='${name}']`, AssertionType.DISPLAYED);
    }
  });

  it('TC03 - Verify X-Agents Page & Pagination', () => {
    cy.logIn();
    Cypress.verification.verifyActions(homePageLocators.homePageLogo, AssertionType.DISPLAYED);
    Cypress.actionHelper.actionMethod(ActionTypes.CLICK, XAgentsPageLocators.XAgentsButton);
    Cypress.verification.verifyActions(XAgentsPageLocators.paginationText,AssertionType.CONTAINTEXT,'1 - 10 of 17 items');
  });
});
