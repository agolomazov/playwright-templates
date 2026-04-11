import { test as base } from '@playwright/test';

import { LoginPage } from '../page/auth/login';
import { RegistrationPage } from '../page/auth/registration';
import { DashboardPage } from '../page/dashboard';

type ApplicationFixture = {
    loginPage: LoginPage;
    registrationPage: RegistrationPage;
    dashboardPage: DashboardPage;
}

export const test = base.extend<ApplicationFixture>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page, 'auth/login');

        await use(loginPage);
    },
    registrationPage: async ({ page }, use) => {
        const registrationPage = new RegistrationPage(page, 'auth/registration');

        await use(registrationPage);
    },
    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPage(page, 'dashboard');

        await use(dashboardPage);
    }
});

export { expect } from '@playwright/test';