import { expect, Page } from "@playwright/test";
import * as allure from 'allure-js-commons';

export abstract class BaseElement {
    constructor(protected page: Page, protected name: string, protected locator: string) {}

    get typeOf() {
        return 'base element';
    }

    async getLocator(nth: number = 0) {
        await allure.step(`Getting locator with "data-testid=${this.locator}" at index "${nth}"`, () => {});
        return this.page.getByTestId(this.locator).nth(nth);
    }

    async checkVisible(nth: number = 0) {
        await allure.step(`Checking that ${this.typeOf} "${this.name}" is visible`, () => {});
        const locator = await this.getLocator(nth);
        await expect(locator).toBeVisible();
    }

    async checkHaveText(text: string, nth: number) {
        await allure.step(`Checking that ${this.typeOf} "${this.name}" has text ${text}`, () => {});
        const locator = await this.getLocator(nth);
        await expect(locator).toHaveText(text);
    }

    async click(nth: number = 0) {
        await allure.step(`Clicking ${this.typeOf} "${this.name}"`, () => {});
        const locator = await this.getLocator(nth);
        await locator.click();
    }
}