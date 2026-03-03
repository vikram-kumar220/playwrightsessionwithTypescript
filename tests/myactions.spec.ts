import { test, expect } from '@playwright/test';
import path from 'playwright';

test('enter text',async({page})=>{
await page.goto('http://127.0.0.1:5500/tests/Actions.html');
await page.locator('xpath=//input[@placeholder="Enter name"]').fill('vikram');
await page.waitForTimeout(5000);
const checkele =page.locator('xpath =//input[@aria-label="I agree to the terms above"]');
await checkele.check();
await expect(checkele).toBeChecked();
await page.waitForTimeout(5000);
const dropdown = page.locator('xpath =//select[@aria-label="Choose a color"]');
await dropdown.selectOption('Green');
await page.waitForTimeout(5000);
await page.locator('xpath=//div[normalize-space()="Row 8"]').click();
await page.getByText('Footer text').scrollIntoViewIfNeeded();
});