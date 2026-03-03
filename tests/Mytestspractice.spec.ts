import { test, expect } from '@playwright/test';

test('Locators Frame Example', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/tests/iframeexample.html');
  const frame =page.frameLocator('#loginFrame')
  const password = frame.getByLabel('Password');
  await password.fill('mypassword')
});

test('placeHolderExample', async ({page}) => {
  await page.goto('http://127.0.0.1:5500/locators.html');
  const placeHolderElement = page.getByPlaceholder('Search here...')
  await placeHolderElement.fill('Searching Here');
  await expect(page.getByText('Welcome, John')).toBeVisible();
  await page.getByAltText('Playwright Logo').click();
  await expect(page.getByTitle('More Info')).toHaveText('Hover over me');
  await page.getByTestId('submit-btn').click();
});

test('xpath example', async ({page}) => {
  await page.goto('http://127.0.0.1:5500/locators.html');
  await page.locator('xpath=//button[normalize-space()="Click Me"]').click();

});

test('ShadowDomExample', async ({page}) => {
  await page.goto('http://127.0.0.1:5500/tests/ShadowDom.html');
  await page.getByText('Details (Open Shadow)').click();


});