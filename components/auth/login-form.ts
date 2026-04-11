import { expect, Locator, Page } from "@playwright/test";
import { BaseComponent } from "../base";
import { InputElement } from "../../elements/input";
import { ButtonElement } from "../../elements/button";

export class LoginFormComponent extends BaseComponent {
    protected readonly emailInput: InputElement;
    protected readonly passwordInput: InputElement;
    protected readonly submitButton: ButtonElement;

    constructor(page: Page) {
        super(page);

        this.emailInput = new InputElement(page, 'Email Input', 'login-form-email-input');
        this.passwordInput = new InputElement(page, 'Password Input', 'login-form-password-input');
        this.submitButton = new ButtonElement(page, 'Login Button', 'login-page-login-button');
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
        await this.emailInput.checkVisible();
        await this.passwordInput.checkVisible();
        await this.submitButton.checkVisible();
    }
}