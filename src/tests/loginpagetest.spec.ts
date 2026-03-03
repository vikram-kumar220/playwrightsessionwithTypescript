import { test,expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { customLogger } from '../logger/customlogger';


const logger = new customLogger
test('Login test with POM + logger', async ({ page }) => {
  const loginPage = new LoginPage(page);
logger.info('Navigating to login page');
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.verifyLoginSuccess();
});
test.describe('Login Suite', () => {

  test('Successful login @smoke', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('Locked out user login @regression', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

});

