import { expect, Locator, Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

import { BasePage } from "./base";

export class DashboardPage extends BasePage {
    protected appTitleLocator: Locator;
    protected welcomeTitleLocator: Locator;
    protected dashboardListItemLocator: Locator;
    protected drawerListItemButtonLocator: Locator;
    protected logoutLinkLocator: Locator;

    constructor(page: Page, url: string) {
        super(page, url);

        this.appTitleLocator = page.getByTestId('navigation-navbar-app-title-text');
        this.welcomeTitleLocator = page.getByTestId('navigation-navbar-welcome-title-text');
        this.dashboardListItemLocator = page.getByTestId('dashboard-drawer-list-item-button');
        this.drawerListItemButtonLocator = page.getByTestId('courses-drawer-list-item-button');
        this.logoutLinkLocator = page.getByTestId('logout-drawer-list-item-button');
    }

    async checkVisible() {
        await allure.step('Проверка видимости страницы Dashboard', async () => {
            await expect(this.appTitleLocator).toBeVisible();

            await expect(this.welcomeTitleLocator).toBeVisible();

            await expect(this.dashboardListItemLocator).toBeVisible();
            await expect(this.drawerListItemButtonLocator).toBeVisible();
            await expect(this.logoutLinkLocator).toBeVisible();
        });
    }

    async logout() {
        await allure.step('Выход из аккаунта', async () => {
            await this.logoutLinkLocator.click();
        })
    }
}