import { expect, Page } from "@playwright/test";
import * as allure from 'allure-js-commons';

export abstract class BaseElement {
    constructor(protected page: Page, protected name: string, protected locator: string) {}

    get typeOf() {
        return 'base element';
    }

    async getLocator(nth: number = 0) {
        await allure.step(`Получение элемента с локатором "data-testid=${this.locator}" и индексом "${nth}"`, () => {});
        return this.page.getByTestId(this.locator).nth(nth);
    }

    async checkVisible(nth: number = 0) {
        await allure.step(`Проверка ${this.typeOf} "${this.name}" на видимость`, () => {});
        const locator = await this.getLocator(nth);
        await expect(locator).toBeVisible();
    }

    async checkHaveText(text: string, nth: number) {
        await allure.step(`Проверка компонента ${this.typeOf} "${this.name}" что он имеет значение ${text}`, () => {});
        const locator = await this.getLocator(nth);
        await expect(locator).toHaveText(text);
    }

    async click(nth: number = 0) {
        await allure.step(`Клик по ${this.typeOf} "${this.name}"`, () => {});
        const locator = await this.getLocator(nth);
        await locator.click();
    }
}