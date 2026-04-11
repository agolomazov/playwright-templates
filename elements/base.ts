import { expect, Page } from "@playwright/test";

export abstract class BaseElement {
    constructor(protected page: Page, protected name: string, protected locator: string) {}

    get typeOf() {
        return 'base element';
    }

    getLocator(nth: number = 0) {
        return this.page.getByTestId(this.locator).nth(nth);
    }

    async checkVisible(nth: number = 0) {
        const locator = this.getLocator(nth);
        await expect(locator).toBeVisible();
    }

    async checkHaveText(text: string, nth: number) {
        const locator = this.getLocator(nth);
        await expect(locator).toHaveText(text);
    }

    async click(nth: number = 0) {
        const locator = this.getLocator(nth);
        await locator.click();
    }
}