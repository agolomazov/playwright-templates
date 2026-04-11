import { expect, Locator, Page } from "@playwright/test";
import { BaseComponent } from "../base";

export class RegistrationForm extends BaseComponent {
    protected readonly emailInput: Locator;
    protected readonly userNameInput: Locator;
    protected readonly passwordInput: Locator;
    protected readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);

        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.userNameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.submitButton = page.getByTestId('registration-page-registration-button');
    }

    async fillForm(
        userName: string,
        email: string,
        password: string
    ) {
        await this.emailInput.fill(email);
        await this.userNameInput.fill(userName);
        await this.passwordInput.fill(password);
    }

    async submit() {
        await this.submitButton.click();
    }

    async checkVisible() {
        await expect(this.emailInput).toBeVisible();
        await expect(this.userNameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.submitButton).toBeVisible();
    }
}