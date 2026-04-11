import { Page } from "@playwright/test";
import * as allure from 'allure-js-commons';

import { ButtonElement } from "../../elements/button";
import { InputElement } from "../../elements/input";
import { BaseComponent } from "../base";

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
        await allure.step('Fill login form', async () => {
            await this.emailInput.fill(email);
            await this.passwordInput.fill(password);
        });
    }

    async submit() {
        await allure.step('Submit login form', async () => {
            await this.submitButton.click();
        })
    }

    async checkVisible() {
        await allure.step('Check visible login form', async () => {
            await this.emailInput.checkVisible();
            await this.passwordInput.checkVisible();
            await this.submitButton.checkVisible();
        });
    }
}