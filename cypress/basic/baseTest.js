import '../actions/fixture.js';               
import { ActionTypes } from '../Utils/actions.js';
import { loginPageLocators } from '../pom/locatorObjects.js';
import { AppConfig } from '../../cypress.config.js';


Cypress.Commands.add('logIn', () => {

    // Perform login using the same ActionTypes and structure
    Cypress.actionHelper.actionMethod(
        ActionTypes.SETTEXT,
        loginPageLocators.usernameField,
        AppConfig.UserName
    );

    Cypress.actionHelper.actionMethod(
        ActionTypes.SETTEXT,
        loginPageLocators.passwordField,
        AppConfig.Password
    );

    Cypress.actionHelper.actionMethod(
        ActionTypes.CLICK,
        loginPageLocators.signInButton
    );
});

export default {};
