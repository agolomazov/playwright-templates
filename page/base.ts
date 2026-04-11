import { expect, Page } from '@playwright/test';

export abstract class BasePage {
    constructor(protected page: Page, protected url: string) {}

    abstract checkVisible(): void;

    async visit() {
        await this.page.goto(`/qa-automation-engineer-ui-course/#/${this.url}`, { waitUntil: 'networkidle' });
    }

    reload() {
        this.page.reload({ waitUntil: 'domcontentloaded' });
    }

    async checkCurrentUrl(expectedUrl: string) {
        await expect(this.page).toHaveURL(`/qa-automation-engineer-ui-course/#/${expectedUrl}`);
    }

    async waitLoad() {
        await this.page.waitForURL(`/qa-automation-engineer-ui-course/#/${this.url}`, {waitUntil: 'domcontentloaded'});
    }
}