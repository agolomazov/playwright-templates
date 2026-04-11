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
        await allure.step('Fill login form', async () => {
            await this.loginForm.fillForm(email, password);
        });
    }

    async submitLoginForm() {
        await allure.step('Submitting login form', async () => {
            await this.loginForm.submit();
        }); 
    }

    async goToRegistration() {
        await allure.step('Click to Registration link', async () => {
            await this.pageRegistrationLink.click();
        })
    }

    async checkVisible() {
        await allure.step('Check visible Login Page', async () => {
            await this.loginForm.checkVisible();
            await this.pageRegistrationLink.checkVisible();
        });
    }
}