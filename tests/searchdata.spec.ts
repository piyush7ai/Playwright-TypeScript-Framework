const { test, expect } = require('@playwright/test');

const testData = [
  { search: 'Playwright' },
  { search: 'Selenium' },
  { search: 'JavaScript' }
];

test.describe('Search functionality', () => {

  for (const data of testData) {

    test(`Search for ${data.search}`, async ({ page }) => {

      await page.goto('https://www.google.com');

      await page.locator('textarea[name="q"]').fill(data.search);

      await page.keyboard.press('Enter');

    });

  }

});