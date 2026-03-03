import { expect,Page } from '@playwright/test';
import { customLogger } from '../logger/customlogger';

export class LoginPage {
    readonly page ;
    readonly passwordInput;
    readonly loginButton;
    readonly productsTitle;
    readonly usernameInput;
  constructor(page: Page) {

    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.productsTitle = page.locator('.product_label'); // appears after login
  }

  async goto() {
   // logger.info('Navigating to login page');
    await this.page.goto('https://www.saucedemo.com/v1/');
  }

  async login(username: string, password: string) {
   // logger.info('Filling username and password');
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

   // logger.info('Clicking login button');
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.productsTitle).toHaveText('Products');
   // logger.info('Login successful, Products page is visible');
  }
}

