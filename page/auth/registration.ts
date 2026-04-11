import { expect, Locator, Page } from '@playwright/test';

import { BasePage } from '../base';

export class RegistrationPage extends BasePage {
    protected readonly emailInput: Locator;
    protected readonly userNameInput: Locator;
    protected readonly passwordInput: Locator;
    protected readonly submitButton: Locator;

    constructor(page: Page, url: string) {
        super(page, url);

        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.userNameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.submitButton = page.getByTestId('registration-page-registration-button');
    }

    async fillRegistrationForm(
        userName: string,
        email: string,
        password: string
    ) {
        await this.emailInput.fill(email);
        await this.userNameInput.fill(userName);
        await this.passwordInput.fill(password);
    }

    async submitRegistrationForm() {
        await this.submitButton.click();
    }

    checkVisible() {
        expect(this.emailInput).toBeVisible();
        expect(this.userNameInput).toBeVisible();
        expect(this.passwordInput).toBeVisible();
        expect(this.submitButton).toBeVisible();
    }
}