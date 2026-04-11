import { expect, Locator, Page } from '@playwright/test';

import { BasePage } from '../base';
import { LoginFormComponent } from '../../components/auth/login-form';

export class LoginPage extends BasePage {
    protected loginForm: LoginFormComponent;
    protected readonly pageRegistrationLinkLocator: Locator;

    constructor(page: Page, url: string) {
        super(page, url);

        this.loginForm = new LoginFormComponent(page);
        this.pageRegistrationLinkLocator = page.getByTestId('login-page-registration-link');
    }

    async fillLoginForm(
        email: string,
        password: string,
    ) {
        await this.loginForm.fillForm(email, password);
    }

    async submitLoginForm() {
        await this.loginForm.submit();
    }

    async goToRegistration() {
        await this.pageRegistrationLinkLocator.click();
    }

    async checkVisible() {
        await this.loginForm.checkVisible();
        expect(this.pageRegistrationLinkLocator).toBeVisible();
    }
}