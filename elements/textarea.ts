import { expect, Locator } from "@playwright/test";
import * as allure from 'allure-js-commons';

import { BaseElement } from "./base";

export class TextareaElement extends BaseElement {
    get typeOf(): string {
        return 'textarea';
    }

    async getLocator(nth: number = 0): Promise<Locator> {
        const locator = await super.getLocator(nth);
        return locator.locator('textarea').first();
    }

    async fill(value: string, nth: number = 0): Promise<void> {
        await allure.step(`Заполняем ${this.typeOf} ${this.name} значением "${value}"`, async () => {
            const locator = await this.getLocator(nth);
            await locator.fill(value);
        });
    }

    async checkHaveValue(value: string, nth: number = 0) {
        await allure.step(`Проверка ${this.typeOf} "${this.name}" значение "${value}"`, async () => {
            const locator = await this.getLocator(nth);
            expect(locator).toHaveValue(value);
        })
    }
}