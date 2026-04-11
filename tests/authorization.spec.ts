import { test } from '../fixtures/base';

test.describe('Тесты авторизации', () => {
  test('Проверка процесса успешной регистрации', async ({ registrationPage, loginPage, dashboardPage }) => {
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

  test('Проверка навигации по вкладкам - Регистрация/Авторизация', async ({ loginPage, registrationPage }) => {    
    await loginPage.visit();
    await loginPage.checkVisible();
    await loginPage.goToRegistration();

    await registrationPage.waitLoad();
    await registrationPage.checkVisible();
  });
})