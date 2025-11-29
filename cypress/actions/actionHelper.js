import { ActionTypes } from '../Utils/actions.js';
import WebActions from '../Utils/WebActions.js';

export default class ActionsHelper {
    webAction;

    constructor() {
        this.webAction = new WebActions();
    }

    async actionMethod(actionType, locatorValue, dataToSet, ...frame) {
        switch (actionType) {
            case ActionTypes.CLICK:
                this.webAction.clickElement(locatorValue);
                break;
            case ActionTypes.CLICKVIAJS:
                this.webAction.clickElementJS(locatorValue);
                break;
            case ActionTypes.DOUBLECLICK:
                this.webAction.doubleClickElement(locatorValue);
                break;
            case ActionTypes.SETTEXT:
                this.webAction.enterElementText(locatorValue, dataToSet);
                break;
            case ActionTypes.CLEARTEXT:
                this.webAction.clearText(locatorValue);
                break;
            case ActionTypes.CHECK:
                this.webAction.checkElement(locatorValue);
                break;
            case ActionTypes.UNCHECK:
                this.webAction.unCheckElement(locatorValue);
                break;
            case ActionTypes.UPLOADFILE:
                this.webAction.uploadFile(locatorValue, dataToSet);
                break;
            case ActionTypes.SETDROPDOWN:
                this.webAction.selectOptionFromDropdown(locatorValue, dataToSet);
                break;
            case ActionTypes.SETDROPDOWNVIAValue:
                this.webAction.selectOptionFromDropdownViaValue(locatorValue, dataToSet);
                break;
            case ActionTypes.HOVER:
                this.webAction.hoverOver(locatorValue);
                break;
            case ActionTypes.SETATTRIBUTE:
                this.webAction.setAttribute(locatorValue, dataToSet);
                break;
            case ActionTypes.GETTEXT:
                return this.webAction.getTextContents(locatorValue);
            case ActionTypes.RETURNELEMENT:
                return this.webAction.getElement(locatorValue);
            case ActionTypes.SCROLLINTOVIEW:
                this.webAction.scrollIntoView(locatorValue);
                break;
            case ActionTypes.KEYPRESS:
                this.webAction.pressKey(locatorValue, dataToSet);
                break;
            case ActionTypes.FOCUS:
                this.webAction.focusElement(locatorValue);
                break;
            case ActionTypes.WAITELEMENT:
                this.webAction.waitForElement(locatorValue);
                break;
            default:
                throw new Error("Wrong ActionType Passed: " + actionType);
        }
    }
}
