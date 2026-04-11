import { Page } from '@playwright/test';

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
        await this.registrationForm.fillForm(userName, email, password);
    }

    async submitRegistrationForm() {
        await this.registrationForm.submit();
    }

    async checkVisible() {
        await this.registrationForm.checkVisible();
        await this.pageLoginLink.checkVisible();
    }
}