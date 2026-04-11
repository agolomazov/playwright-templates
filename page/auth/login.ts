import { Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

import { LoginFormComponent } from '../../components/auth/login-form';
import { LinkElement } from '../../elements/link';
import { BasePage } from '../base';

export class LoginPage extends BasePage {
    protected readonly loginForm: LoginFormComponent;
    protected readonly pageRegistrationLink: LinkElement;

    constructor(page: Page, url: string) {
        super(page, url);

        this.loginForm = new LoginFormComponent(page);
        this.pageRegistrationLink = new LinkElement(page, 'Registration', 'login-page-registration-link');
    }

    async fillLoginForm(
        email: string,
        password: string,
    ) {
        await allure.step('Заполнение формы авторизации', async () => {
            await this.loginForm.fillForm(email, password);
        });
    }

    async submitLoginForm() {
        await allure.step('Отправка формы авторизации', async () => {
            await this.loginForm.submit();
        }); 
    }

    async goToRegistration() {
        await allure.step('Клик по ссылке "Регистрация"', async () => {
            await this.pageRegistrationLink.click();
        })
    }

    async checkVisible() {
        await allure.step('Проверка видимости страницы Авторизации', async () => {
            await this.loginForm.checkVisible();
            await this.pageRegistrationLink.checkVisible();
        });
    }
}