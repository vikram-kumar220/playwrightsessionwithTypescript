import { test, expect } from '@playwright/test';
import { gettestData,getJsonArray,getJsonObject } from '../utils/testDataReader';
import { customLogger } from '../logger/customlogger';
import { TestDataGenerator } from '../utils/TestDataGenerator';
import { setDevice } from '../utils/deviceUtils'; 
import { VisualUtil } from '../utils/visualUtils';

test('get BaseURL From the Test Data reader', async ({ page }) => {
    const url =gettestData("base_url");
    console.log("The Base URL value is "+url)
    await page.goto(url);

 
});
test('get Data from json Object and Array', async ({ page }) => {
    const url =gettestData("base_url");
    console.log("The Base URL value is "+url)
    await page.goto(url);
  const user = getJsonObject("user");
  console.log(user.name);
  console.log(user.role);
  const ids = getJsonArray("ids");
  console.log(ids[1]);
 
});
const loginData = [
 { username: 'standard_user', password: 'secret_sauce' },   // valid creds
 { username: 'locked_out_user', password: 'secret_sauce' }, // locked user
 { username: 'invalid_user', password: 'wrong_pass' }       // invalid creds
];


test.describe('Login Tests with Data Provider', () => {
 for (const data of loginData) {
   test(`Login test with username: ${data.username}`, async ({ page }) => {
     await page.goto('https://www.saucedemo.com/v1/');


     await page.fill('#user-name', data.username);
     await page.fill('#password', data.password);
     await page.click('#login-button');


     if (data.username === 'standard_user' && data.password === 'secret_sauce') {
       // successful login
       await expect(page).toHaveURL(/inventory.html/);
     } else {
       // failed login
       await expect(page.locator('[data-test="error"]')).toBeVisible();
     }
   });
 }
});

const loginDatas = getJsonArray("loginData"); // loads from JSON file




test.describe("Login Tests with Data Provider using json", () => {
 for (const data of loginData) {
   test(`Login test using conts login data from Json with username: ${data.username}`, async ({ page }) => {
     await page.goto("https://www.saucedemo.com/v1/");




     await page.fill("#user-name", data.username);
     await page.fill("#password", data.password);
     await page.click("#login-button");




     if (data.username === "standard_user" && data.password === "secret_sauce") {
       // successful login
       await expect(page).toHaveURL(/inventory.html/);
     } else {
       // failed login
       await expect(page.locator('[data-test="error"]')).toBeVisible();
     }
   });
 }
});


const logger = new customLogger();


test('Login test with logger', async ({ page }) => {
 logger.info('Navigating to login page');
 await page.goto('https://www.saucedemo.com/v1/');


 logger.info('Filling username and password');
 await page.fill('#user-name', 'standard_user');
 await page.fill('#password', 'secret_sauce');


 logger.info('Clicking login button');
 await page.click('#login-button');


 logger.info('Checking for inventory page load');
 await expect(page.locator('.product_label')).toHaveText('Products');


 logger.info('✅ Login successful');
});
test('generate random test data', () => {
  // Random string
  const randomString = TestDataGenerator.generateRandomString(10);
  console.log('Random String:', randomString);

  // Random alphanumeric string
  const randomAlphanumeric = TestDataGenerator.generateRandomAlphanumeric(12);
  console.log('Random Alphanumeric:', randomAlphanumeric);

  // Random integer between 1 and 100
  const randomInt = TestDataGenerator.generateRandomInteger(1, 100);
  console.log('Random Integer:', randomInt);

  // Random email
  const randomEmail = TestDataGenerator.generateRandomEmail();
  console.log('Random Email:', randomEmail);

  // Random phone number
  const randomPhone = TestDataGenerator.generateRandomPhone();
  console.log('Random Phone:', randomPhone);

  // Random date between Jan 1, 2020 and Dec 31, 2025
  const randomDate = TestDataGenerator.generateRandomDate(new Date('2020-01-01'), new Date('2025-12-31'));
  console.log('Random Date:', randomDate);
});
test('example test', async ({ page }) => {
  await page.goto('https://www.timeanddate.com/');
  await expect(page).toHaveScreenshot();
});

test('mobile view snapshot', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 }); // iPhone X
  await page.goto('https://playwright.dev/');
  expect(await page.screenshot()).toMatchSnapshot({threshold: 0.1});
});

test("Open Amazon on iPhoneX viewport", async ({ page }) => {
  await setDevice(page, "iPhoneX"); // just one call
  await page.goto("https://www.amazon.com");
  await page.screenshot({ path: "amazon-iPhoneX.png" });
});

test('homepage visual test', async ({ page }, testInfo) => {
  await page.goto('https://example.com');
  expect(await page.screenshot()).toMatchSnapshot(`${testInfo.title}.png`);
});

test('Homepage full-page visual test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await VisualUtil.compareFullPage(page, 'homepage');
});

test('Docs link visual test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const docsLink = page.locator('a:get-by-text("Docs")');
  await VisualUtil.compareElement(docsLink, 'docs-link');
});

test('Mobile layout test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await VisualUtil.compareResponsive(page, 'homepage-mobile', 375, 812);
});






