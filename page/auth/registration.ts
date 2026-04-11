import { Page } from '@playwright/test';
import * as allure from 'allure-js-commons';

import { RegistrationForm } from '../../components/auth/registration-form';
import { LinkElement } from '../../elements/link';
import { BasePage } from '../base';

export class RegistrationPage extends BasePage {
    protected readonly registrationForm: RegistrationForm;
    protected readonly pageLoginLink: LinkElement;

    constructor(page: Page, url: string) {
        super(page, url);

        this.registrationForm = new RegistrationForm(page);
        this.pageLoginLink = new LinkElement(page, 'Login Link', 'registration-page-login-link');
    }

    async fillRegistrationForm(
        userName: string,
        email: string,
        password: string
    ) {
        await allure.step('Заполнение формы регистрации', async () => {
            await this.registrationForm.fillForm(userName, email, password);
        });
    }

    async submitRegistrationForm() {
        await allure.step('Отправка формы регистрации', async () => {
            await this.registrationForm.submit();
        })
    }

    async checkVisible() {
        await allure.step('Проверка видимости страницы Регистрации', async () => {
            await this.registrationForm.checkVisible();
            await this.pageLoginLink.checkVisible();
        });
    }
}