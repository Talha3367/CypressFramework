import WebActions from '../Utils/WebActions.js';
import { AssertionType } from '../Utils/actions.js';

export default class VerifyActions {
    webAction;

    constructor() {
        this.webAction = new WebActions();
    }

    async verifyActions(locatorValue, assertionType, expectedValue = null, frame = []) {
        switch (assertionType) {
            case AssertionType.EQUALCHECK:
                this.webAction.verifyElementText(locatorValue, expectedValue);
                break;
            case AssertionType.CONTAINTEXT:
                this.webAction.verifyElementContainsText(locatorValue, expectedValue);
                break;
            case AssertionType.DISPLAYED:
                this.webAction.verifyElementIsDisplayed(locatorValue);
                break;
            case AssertionType.ENABLED:
                this.webAction.verifyElementIsEnabled(locatorValue);
                break;
            case AssertionType.DISABLED:
                this.webAction.verifyElementIsDisabled(locatorValue);
                break;
            case AssertionType.TABLEDATAEXISTS:
                this.webAction.verifyTableDataExists(locatorValue);
                break;
            case AssertionType.PROPERTYCHECK:
                this.webAction.verifyElementAttribute(locatorValue, expectedValue);
                break;
            case AssertionType.NOTDISPLAYED:
                this.webAction.verifyElementIsNotDisplayed(locatorValue);
                break;
            case AssertionType.ATTRIBUTENOTEXIST:
                this.webAction.verifyElementAttributeNotExist(locatorValue, expectedValue);
                break;
            case AssertionType.NOTEXIST:
                this.webAction.verifyElementNotExist(locatorValue);
                break;
            case AssertionType.ISHIDDEN:
                this.webAction.verifyElementIsHidden(locatorValue);
                break;
            case AssertionType.VERIFYHAVECLASS:
                this.webAction.verifyHaveClass(locatorValue, expectedValue);
                break;
            case AssertionType.VERIFYHAVECLASSPATTERN:
                this.webAction.verifyHaveClassPattern(locatorValue, expectedValue);
                break;
            case AssertionType.VERIFYELEMENTCHECKED:
                this.webAction.verifyElementisChecked(locatorValue);
                break;
            case AssertionType.VERIFYELEMENTNOTCHECKED:
                this.webAction.verifyElementNotChecked(locatorValue);
                break;
            case AssertionType.TEXTSTARTSWITH:
                this.webAction.verifyElementTextStartsWith(locatorValue, expectedValue);
                break;
            case AssertionType.TEXTENDSWITH:
                this.webAction.verifyElementTextEndsWith(locatorValue, expectedValue);
                break;
            case AssertionType.PLACEHOLDERVALUE:
                this.webAction.verifyPlaceholderValue(locatorValue, expectedValue);
                break;
            case AssertionType.CSSVALUECHECK:
                this.webAction.verifyCssValue(
                    locatorValue,
                    expectedValue.property,
                    expectedValue.value
                );
                break;
            case AssertionType.COUNTMATCH:
                this.webAction.verifyElementCount(locatorValue, expectedValue);
                break;
            default:
                throw new Error('Wrong AssertionType Passed: ' + assertionType);
        }
    }
}
