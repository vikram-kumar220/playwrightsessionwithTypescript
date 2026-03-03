import { test, expect } from '@playwright/test';
test('Show Alert accept', async ({page}) => {
  await page.goto('http://127.0.0.1:5500/tests/Dialog.html');
  page.on('dialog', dialog => dialog.accept());
await page.getByText('Show Alert').click();
});

test('Show conform click on Dismiss',async ({page})=> {
await page.goto('http://127.0.0.1:5500/tests/Dialog.html');
  page.on('dialog', dialog => dialog.dismiss());
  const dialog1 = await page.getByText('Show confirm');
  await dialog1.click();
});

test('print page example',async ({page})=>{
await page.goto('http://127.0.0.1:5500/tests/Dialog.html')
await page.evaluate('(() => {window.waitForPrintDialog = new Promise(f => window.print = f);})()');
await page.getByText('Print Page').click();
await page.waitForFunction('window.waitForPrintDialog');
});

test('AARP click on links',async({page})=>{
  await page.goto('https://www-pi.aarp.org/')
  const healthlink =page.locator('xpath=//span[contains(text(),"Health")]');
  await healthlink.hover();
  await healthlink.click();
  const title = await page.title();
  console.log(`Page title is: ${title}`);
  await expect(page).toHaveTitle(`Top Health News and Guidance for the 50+`);
  const events =  page.locator('xpath =//h2[contains(text(),"Events Recommended For You")]');
  const eventsText = await events.textContent();
  console.log(`the events text is ${eventsText}`);
  await page.close();

});