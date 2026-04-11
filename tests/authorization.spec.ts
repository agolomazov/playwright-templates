import { test } from '@playwright/test';
import { RegistrationPage } from '../page/auth/registration';
import { LoginPage } from '../page/auth/login';
import { DashboardPage } from '../page/dashboard';

test('Registration flow test', async ({ page }) => {
  const registrationPage = new RegistrationPage(page, 'auth/registration');
  const loginPage = new LoginPage(page, 'auth/login');
  const dashboardPage = new DashboardPage(page, 'dashboard');

  await registrationPage.visit();
  await registrationPage.checkVisible();
  await registrationPage.fillRegistrationForm(
    'user.name@gmail.com',
    'username',
    'password'
  );
  await registrationPage.submitRegistrationForm();
 
  
  await dashboardPage.waitLoad();
  await dashboardPage.checkVisible();
  await dashboardPage.logout();

  await loginPage.waitLoad();
  await loginPage.checkVisible();
  await loginPage.fillLoginForm(
    'user.name@gmail.com',
    'password'
  );

  await loginPage.submitLoginForm();
});

test('Navigation from login page to registration page', async ({ page }) => {
  const loginPage = new LoginPage(page, 'auth/login');
  const registrationPage = new RegistrationPage(page, 'auth/registration');
  
  await loginPage.visit();
  await loginPage.checkVisible();
  await loginPage.goToRegistration();

  await registrationPage.waitLoad();
  await registrationPage.checkVisible();
})