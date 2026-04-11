import { expect, Locator, Page } from "@playwright/test";
import { BaseComponent } from "../base";

export class LoginFormComponent extends BaseComponent {
    protected readonly emailInput: Locator;
    protected readonly passwordInput: Locator;
    protected readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);

        this.emailInput = page.getByTestId('login-form-email-input').getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByTestId('login-form-password-input').getByRole('textbox', { name: 'Password' });
        this.submitButton = page.getByTestId('login-page-login-button');
    }

    async fillForm(
        email: string,
        password: string,
    ) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
    }

    async submit() {
        await this.submitButton.click();
    }

    async checkVisible() {
        expect(this.emailInput).toBeVisible();
        expect(this.passwordInput).toBeVisible();
        expect(this.submitButton).toBeVisible();
    }
}