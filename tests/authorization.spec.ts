import * as allure from 'allure-js-commons';
import { Severity } from "allure-js-commons";

import { test } from '../fixtures/base';

import { AllureTag } from '../tools/allure/tags';
import { AllureEpic } from '../tools/allure/epics';
import { AllureFeature } from '../tools/allure/features';
import { AllureStory } from '../tools/allure/stories';

test.describe('Тесты авторизации', () => {
  test('Проверка процесса успешной регистрации', async ({ registrationPage, loginPage, dashboardPage }) => {
    await allure.displayName('Авторизация пользователя и навигация по приложению');
    await allure.description('Простая авторизация пользователя и навигация его по всему приложению');
    await allure.tags(AllureTag.AUTHORIZATION, AllureTag.DASHBOARD);
    await allure.epic(AllureEpic.AUTH);
    await allure.feature(AllureFeature.AUTHENTICATION);
    await allure.story(AllureStory.AUTHENTICATION);
    await allure.parentSuite(AllureEpic.AUTH);
    await allure.suite(AllureFeature.AUTHENTICATION)
    await allure.subSuite(AllureStory.AUTHENTICATION);
    await allure.severity(Severity.BLOCKER);
    await allure.issue('https://tracker.yandex.ru/COMMITTMS/456', 'Yandex Tracker');
    await allure.tms('https://tms.commit.ru/cases/auth', 'TMS');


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
    await allure.displayName('Проверка навигации по приложению');
    await allure.description('Навигация пользователя по приложению');
    await allure.tags(AllureTag.AUTHORIZATION, AllureTag.DASHBOARD);
    await allure.epic(AllureEpic.AUTH);
    await allure.feature(AllureFeature.AUTHENTICATION);
    await allure.story(AllureStory.AUTHENTICATION);
    await allure.parentSuite(AllureEpic.AUTH);
    await allure.suite(AllureFeature.AUTHENTICATION)
    await allure.subSuite(AllureStory.AUTHENTICATION);
    await allure.severity(Severity.BLOCKER);
    await allure.issue('https://tracker.yandex.ru/COMMITTMS/456', 'Yandex Tracker');
    await allure.tms('https://tms.commit.ru/cases/auth', 'TMS');

    await loginPage.visit();
    await loginPage.checkVisible();
    await loginPage.goToRegistration();

    await registrationPage.waitLoad();
    await registrationPage.checkVisible();
  });
})