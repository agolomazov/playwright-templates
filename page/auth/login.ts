import { expect, Locator, Page } from '@playwright/test';

import { BasePage } from '../base';

export class LoginPage extends BasePage {
    protected readonly emailInput: Locator;
    protected readonly passwordInput: Locator;
    protected readonly submitButton: Locator;
    protected readonly pageRegistrationLinkLocator: Locator;

    constructor(page: Page, url: string) {
        super(page, url);

        this.emailInput = page.getByTestId('login-form-email-input').getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByTestId('login-form-password-input').getByRole('textbox', { name: 'Password' });
        this.submitButton = page.getByTestId('login-page-login-button');
        this.pageRegistrationLinkLocator = page.getByTestId('login-page-registration-link');
    }

    async fillLoginForm(
        email: string,
        password: string,
    ) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
    }

    async submitLoginForm() {
        await this.submitButton.click();
    }

    async goToRegistration() {
        await this.pageRegistrationLinkLocator.click();
    }

    async checkVisible() {
        expect(this.emailInput).toBeVisible();
        expect(this.passwordInput).toBeVisible();
        expect(this.submitButton).toBeVisible();
        expect(this.pageRegistrationLinkLocator).toBeVisible();
    }
}