import { expect } from "@playwright/test";
import { BaseElement } from "./base";

export class ButtonElement extends BaseElement {
    get typeOf() {
        return 'button';
    }

    checkEnabled(nth: number = 0) {
        const locator = this.getLocator(nth);
        expect(locator).toBeEnabled();
    }

    checkDisabled(nth: number = 0) {
        const locator = this.getLocator(nth);
        expect(locator).toBeDisabled();
    }
}