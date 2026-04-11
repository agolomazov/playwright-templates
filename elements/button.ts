import { expect } from "@playwright/test";
import * as allure from 'allure-js-commons';

import { BaseElement } from "./base";

export class ButtonElement extends BaseElement {
    get typeOf() {
        return 'button';
    }

    async checkEnabled(nth: number = 0) {
        await allure.step(`Checking that ${this.typeOf} "${this.name}" is enabled`, () => {});
        const locator = await this.getLocator(nth);
        expect(locator).toBeEnabled();
    }

    async checkDisabled(nth: number = 0) {
        await allure.step(`Checking that ${this.typeOf} "${this.name}" is disabled`, () => {});
        const locator = await this.getLocator(nth);
        expect(locator).toBeDisabled();
    }
}