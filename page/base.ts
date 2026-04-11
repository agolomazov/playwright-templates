import { expect, Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

export abstract class BasePage {
    constructor(protected page: Page, protected url: string) {}

    abstract checkVisible(): void;

    async visit() {
        await allure.step(`Открытие страницы "${this.page.url()}"`, async () => {
            await this.page.goto(`/qa-automation-engineer-ui-course/#/${this.url}`, { waitUntil: 'networkidle' });
        });
    }

    async reload() {
        await allure.step(`Перезагрузка страницы "${this.page.url()}"`, async () => {
            this.page.reload({ waitUntil: 'domcontentloaded' });
        });
    }

    async checkCurrentUrl(expectedUrl: string) {
        await allure.step(`Проверка текущей страницы по паттерну "${expectedUrl}"`, async () => {
            await expect(this.page).toHaveURL(`/qa-automation-engineer-ui-course/#/${expectedUrl}`);
        });
    }

    async waitLoad() {
        await allure.step(`Ожидание загрузки страницы "${this.url}"`, async () => {
            await this.page.waitForURL(`/qa-automation-engineer-ui-course/#/${this.url}`, {waitUntil: 'domcontentloaded'});
        });
        
    }
}