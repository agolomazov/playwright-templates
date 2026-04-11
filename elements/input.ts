import { expect } from "@playwright/test";
import { BaseElement } from "./base";

export class InputElement extends BaseElement {
    get typeOf() {
        return 'input';
    }

    getLocator(nth: number = 0) {
        return super.getLocator(nth).locator('input');
    }

    async fill(value: string, nth: number = 0) {
        const locator = this.getLocator(nth);
        await locator.fill(value);
    }

    async checkHaveValue(value: string, nth: number = 0) {
        const locator = this.getLocator(nth);
        await expect(locator).toHaveValue(value);
    }
}