// Login page locators
export const loginPageLocators = {
  usernameField: "//input[@type='email']",
  passwordField: "//input[@type='password']",
  signInButton: "//button[.//span[normalize-space()='sign in']]",
};

// Home page locators
export const homePageLocators = {
  homePageLogo: "//img[@alt='Brand']",
  patternsButton: "//a[.//span[text()='Patterns']]",
  XAgentsButton: "//a[.//span[text()='X-Agents']]",
};

// Pattern page locators
export const patternPageLocators = {
  patternTitle: "//p[contains(@class,'MuiTypography-body1')]",
};

// X-Agents page locators
export const XAgentsPageLocators = {
  XAgentsButton: "//a[.//span[text()='X-Agents']]",
  paginationText: "//div[@style[contains(.,'display: flex') and contains(.,'justify-content: space-between')]]/div[1]",
};

