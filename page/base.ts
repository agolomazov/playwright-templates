import { expect, Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

export abstract class BasePage {
    constructor(protected page: Page, protected url: string) {}

    abstract checkVisible(): void;

    async visit() {
        await allure.step(`Openning the url "${this.page.url()}"`, async () => {
            await this.page.goto(`/qa-automation-engineer-ui-course/#/${this.url}`, { waitUntil: 'networkidle' });
        });
    }

    async reload() {
        await allure.step(`Reloading page with url "${this.page.url()}"`, async () => {
            this.page.reload({ waitUntil: 'domcontentloaded' });
        });
    }

    async checkCurrentUrl(expectedUrl: string) {
        await allure.step(`Checking that current url matches pattern "${expectedUrl}"`, async () => {
            await expect(this.page).toHaveURL(`/qa-automation-engineer-ui-course/#/${expectedUrl}`);
        });
    }

    async waitLoad() {
        await allure.step(`Waiting load page "${this.url}"`, async () => {
            await this.page.waitForURL(`/qa-automation-engineer-ui-course/#/${this.url}`, {waitUntil: 'domcontentloaded'});
        });
        
    }
}