import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('homepage', () => { // 2
  test('should not have any automatically detectable accessibility issues', async ({ page }) => {
    await page.goto('https:www-pi.aarp.org'); // 3

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze(); // 4

    expect(accessibilityScanResults.violations).toEqual([]); // 5
  });
});
test('3 navigation menu should have no automatically detectable accessibility violations on playwright.dev', async ({ page }) => {
 // Go to Playwright site
 await page.goto('https://playwright.dev/');

 // If the nav is hidden, click the "Toggle menu" button
//   const toggle = page.getByRole('button', { name: /menu|toggle/i });
//   if (await toggle.count() > 0) {
//     await toggle.click();
//   }

 // Wait for the main nav to appear
 const nav = page.locator('nav[aria-label="Main"]');
 await expect(nav).toBeVisible({ timeout: 5000 });

 // Run axe-core accessibility scan scoped to the navigation
 const results = await new AxeBuilder({ page })
 .include('nav[aria-label="Main"]')
 .analyze();

 // Log violations if any
//   if (results.violations.length > 0) {
//     console.log('Accessibility Violations:', JSON.stringify(results.violations, null, 2));
//   }

 // Assert no violations
 expect(results.violations).toEqual([]);
});
test('should not have any automatically detectable WCAG A or AA violations', async ({ page }) => {
 await page.goto('https://playwright.dev/');

 const accessibilityScanResults = await new AxeBuilder({ page })
     .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
     .analyze();

 expect(accessibilityScanResults.violations).toEqual([]);
});
test('example with attachment', async ({ page }, testInfo) => {
 await page.goto('https://playwright.dev/');

 const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

 await testInfo.attach('accessibility-scan-results', {
   body: JSON.stringify(accessibilityScanResults, null, 2),
   contentType: 'application/json'
 });

 expect(accessibilityScanResults.violations).toEqual([]);
});
test('7 should not have critical accessibility violations', async ({ page }) => {
 await page.goto('https://playwright.dev/');
 const results = await new AxeBuilder({ page }).analyze();
 const criticalViolations = results.violations.filter(v => v.impact === 'serious');
 if (criticalViolations.length > 0) {
   console.log('Critical accessibility violations:', criticalViolations);
 }
 expect(criticalViolations).toEqual([]);
});


