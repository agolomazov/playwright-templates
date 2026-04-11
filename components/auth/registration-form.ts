import { Page } from "@playwright/test";
import * as allure from 'allure-js-commons';

import { ButtonElement } from "../../elements/button";
import { InputElement } from "../../elements/input";
import { BaseComponent } from "../base";

export class RegistrationForm extends BaseComponent {
    protected readonly emailInput: InputElement;
    protected readonly userNameInput: InputElement;
    protected readonly passwordInput: InputElement;
    protected readonly submitButton: ButtonElement;

    constructor(page: Page) {
        super(page);

        this.emailInput = new InputElement(page, 'Email Input', 'registration-form-email-input');
        this.userNameInput = new InputElement(page, 'Username Input', 'registration-form-username-input');
        this.passwordInput = new InputElement(page, 'Password Input', 'registration-form-password-input');

        this.submitButton = new ButtonElement(page, 'Registration Button', 'registration-page-registration-button');
    }

    async fillForm(
        userName: string,
        email: string,
        password: string
    ) {
        await allure.step('Заполнение компонента Форма Регистрации', async () => {
            await this.emailInput.fill(email);
            await this.userNameInput.fill(userName);
            await this.passwordInput.fill(password);
        });
    }

    async submit() {
        await allure.step('Отправка Формы Регистрации', async () => {
            await this.submitButton.click();
        })
    }

    async checkVisible() {
        await allure.step('Проверка видимости компонентов Формы Регистрации', async () => {
            await this.emailInput.checkVisible();
            await this.userNameInput.checkVisible();
            await this.passwordInput.checkVisible();
            await this.submitButton.checkVisible();
        })
    }
}