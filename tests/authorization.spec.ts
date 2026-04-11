import { test, expect } from '@playwright/test';

test('Registration flow test', async ({ page }) => {
  await page.goto('/qa-automation-engineer-ui-course/#/auth/registration');

  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('user.name@gmail.com');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('username');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('password');
  await page.getByTestId('registration-page-registration-button').click();
 
  
  await page.waitForURL('/qa-automation-engineer-ui-course/#/dashboard', {waitUntil: 'domcontentloaded'});
  const toolbar = page.getByTestId('dashboard-toolbar-title-text');

  expect(toolbar).toBeVisible();
  expect(toolbar).toHaveText('Dashboard');

  await expect(page.getByTestId('navigation-navbar-app-title-text')).toBeVisible();
  await expect(page.getByTestId('navigation-navbar-welcome-title-text')).toHaveText('Welcome, username!');

  await expect(page.getByTestId('dashboard-drawer-list-item-button')).toBeVisible();
  await expect(page.getByTestId('courses-drawer-list-item-button')).toBeVisible();

  const logoutLink = page.getByTestId('logout-drawer-list-item-button');
  
  await expect(logoutLink).toBeVisible();
  await logoutLink.click();

  await page.waitForURL('/qa-automation-engineer-ui-course/#/auth/login', {waitUntil: 'domcontentloaded'});
  
  const loginEmail = page.getByTestId('login-form-email-input').getByRole('textbox', { name: 'Email' });
  const loginPass = page.getByTestId('login-form-password-input').getByRole('textbox', { name: 'Password' });
  const loginButton = page.getByTestId('login-page-login-button');

  await loginEmail.click();
  await loginEmail.fill('user.name@gmail.com');
  await loginPass.click();
  await loginPass.fill('password');
  await loginButton.click();
  
  await page.waitForURL('/qa-automation-engineer-ui-course/#/dashboard', {waitUntil: 'domcontentloaded'});

  await expect(page.getByTestId('navigation-navbar-app-title-text')).toBeVisible();
  await expect(page.getByTestId('navigation-navbar-welcome-title-text')).toHaveText('Welcome, username!');

  await expect(page.getByTestId('dashboard-drawer-list-item-button')).toBeVisible();
  await expect(page.getByTestId('courses-drawer-list-item-button')).toBeVisible();
});

test('Navigation from login page to registration page', async ({ page }) => {
  await page.goto('/qa-automation-engineer-ui-course/#/auth/login');

  await page.getByTestId('login-page-registration-link').click();

  await page.waitForURL('/qa-automation-engineer-ui-course/#/auth/registration', { waitUntil: 'domcontentloaded' });

  await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
})