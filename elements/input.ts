import { expect } from "@playwright/test";
import * as allure from 'allure-js-commons';

import { BaseElement } from "./base";

export class InputElement extends BaseElement {
    get typeOf() {
        return 'input';
    }

    async getLocator(nth: number = 0) {
        const locator = await super.getLocator(nth);
        return locator.locator('input');
    }

    async fill(value: string, nth: number = 0) {
        await allure.step(`Fill ${this.typeOf} to value "${value}"`, () => {});
        const locator = await this.getLocator(nth);
        await locator.fill(value);
    }

    async checkHaveValue(value: string, nth: number = 0) {
        await allure.step(`Checking that ${this.typeOf} "${this.name}" has a "${value}"`, () => {});
        const locator = await this.getLocator(nth);
        await expect(locator).toHaveValue(value);
    }
}