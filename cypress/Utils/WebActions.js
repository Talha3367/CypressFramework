// cypress/Utils/WebActions.js

// Ensure you have cypress-xpath installed for XPath support
// npm install -D cypress-xpath
// and import it in your support/index.js: require('cypress-xpath');

export default class WebActions {
  constructor() {
    // Cypress does not require a page instance
  }

  // =======================
  // Element retrieval
  // =======================

  getElement(locator, timeout = 20000) {
    if (!locator || typeof locator !== 'string') {
      throw new Error(`Invalid locator passed to getElement: ${locator}`);
    }

    if (locator.startsWith('//') || locator.startsWith('(')) {
      return cy.xpath(locator, { timeout });
    }
    return cy.get(locator, { timeout });
  }

  waitForElement(locator, timeout = 20000) {
    return this.getElement(locator, timeout);
  }

  waitForElementNotVisible(locator, timeout = 20000) {
    return this.getElement(locator, timeout).should('not.be.visible');
  }

  waitForElementExist(locator, timeout = 20000) {
    return this.getElement(locator, timeout);
  }

  // =======================
  // Element Actions
  // =======================

  clickElement(locator) {
    return this.waitForElement(locator).click();
  }

  clickElementJS(locator) {
    return this.waitForElement(locator).then($el => $el[0].click());
  }

  doubleClickElement(locator) {
    return this.waitForElement(locator).dblclick();
  }

  enterElementText(locator, text) {
    return this.waitForElement(locator).clear().type(text);
  }

  checkElement(locator) {
    return this.waitForElement(locator).check();
  }

  unCheckElement(locator) {
    return this.waitForElement(locator).uncheck();
  }

  uploadFile(locator, fileName) {
    return this.waitForElement(locator).attachFile(fileName); // requires cypress-file-upload
  }

  selectOptionFromDropdown(locator, option) {
    return this.waitForElement(locator).select(option);
  }

  selectOptionFromDropdownViaValue(locator, value) {
    return this.waitForElement(locator).select(value);
  }

  hoverOver(locator) {
    return this.waitForElement(locator).trigger('mouseover');
  }

  setAttribute(locator, attributeName, value) {
    return this.waitForElement(locator).invoke('attr', attributeName, value);
  }

  pressKey(locator, key) {
    return this.waitForElement(locator).type(`{${key}}`);
  }

  focusElement(locator) {
    return this.waitForElement(locator).focus();
  }

  scrollIntoView(locator) {
    return this.waitForElement(locator).scrollIntoView();
  }

  // =======================
  // Verification / Assertions
  // =======================

  getTextContents(locator) {
    return this.waitForElement(locator).invoke('text');
  }

  verifyElementText(locator, expectedText) {
    return this.waitForElement(locator).should('have.text', expectedText);
  }

  verifyElementContainsText(locator, text) {
    return this.waitForElement(locator).should('contain.text', text);
  }

  verifyElementIsDisplayed(locator) {
    return this.waitForElement(locator).should('be.visible');
  }

  verifyElementIsNotDisplayed(locator) {
    return this.getElement(locator).should('not.be.visible');
  }

  verifyElementIsEnabled(locator) {
    return this.waitForElement(locator).should('be.enabled');
  }

  verifyElementIsDisabled(locator) {
    return this.waitForElement(locator).should('be.disabled');
  }

  verifyElementIsChecked(locator) {
    return this.waitForElement(locator).should('be.checked');
  }

  verifyElementNotChecked(locator) {
    return this.waitForElement(locator).should('not.be.checked');
  }

  verifyElementHaveClass(locator, className) {
    return this.waitForElement(locator).should('have.class', className);
  }

  verifyElementHaveClassPattern(locator, regexPattern) {
    return this.waitForElement(locator).invoke('attr', 'class').then(classes => {
      expect(classes).to.match(new RegExp(regexPattern));
    });
  }

  verifyElementNotExist(locator) {
    return this.getElement(locator).should('not.exist');
  }

  verifyTableDataExists(locator) {
    return this.waitForElement(locator).its('length').should('be.gte', 1);
  }

  verifyCssValue(locator, property, value) {
    return this.waitForElement(locator).should('have.css', property, value);
  }

  verifyPlaceholderValue(locator, value) {
    return this.waitForElement(locator).should('have.attr', 'placeholder', value);
  }

  verifyElementCount(locator, count) {
    return this.getElement(locator).should('have.length', count);
  }

  checkAndClickElement(locator) {
    return this.getElement(locator).then($el => {
      if ($el.length) cy.wrap($el).click();
    });
  }
}
