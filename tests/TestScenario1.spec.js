import { test, expect } from '@playwright/test';

test('Test Scenario 1 - Simple Form Demo', async ({ page }) => {

  page.on('request', request => {
    console.log('➡️ Request:', request.method(), request.url());
  });

  page.on('response', response => {
    console.log('⬅️ Response:', response.status(), response.url());
  });

  page.on('console', msg => {
    console.log(`🖥️ Console [${msg.type()}]: ${msg.text()}`);
  });

  page.on('pageerror', error => {
    console.log('🔥 Page Error:', error.message);
  });

  const message = 'Welcome to TestMu AI';

  // Open page
await page.goto('https://www.lambdatest.com/selenium-playground');

// Click Simple Form Demo
await page.getByText('Simple Form Demo').click();

// Wait for page load
await page.waitForLoadState('domcontentloaded');

// Fill input
await page.fill('#user-message', message);

// Click button
const showBtn = page.locator('#showInput');
await showBtn.waitFor({ state: 'visible' });
await showBtn.click();

// Validate output
const output = page.locator('#message');
await output.waitFor({ state: 'visible' });
await expect(output).toHaveText(message);

});