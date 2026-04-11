import { expect, Locator, Page } from '@playwright/test';

import { RegistrationForm } from '../../components/auth/registration-form';
import { BasePage } from '../base';

export class RegistrationPage extends BasePage {
    protected registrationForm: RegistrationForm;
    protected readonly pageLoginLinkLocator: Locator;

    constructor(page: Page, url: string) {
        super(page, url);

        this.registrationForm = new RegistrationForm(page);
        this.pageLoginLinkLocator = page.getByTestId('registration-page-login-link');
    }

    async fillRegistrationForm(
        userName: string,
        email: string,
        password: string
    ) {
        await this.registrationForm.fillForm(userName, email, password);
    }

    async submitRegistrationForm() {
        await this.registrationForm.submit();
    }

    async checkVisible() {
        await this.registrationForm.checkVisible();
        await expect(this.pageLoginLinkLocator).toBeVisible();
    }
}