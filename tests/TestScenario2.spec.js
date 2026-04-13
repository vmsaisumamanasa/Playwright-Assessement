import { test, expect } from '@playwright/test';

test('Test Scenario 2 - Drag & Drop Slider', async ({ page }) => {
  page.on('console', msg => console.log('Console:', msg.text()));
  page.on('request', req => console.log('Request:', req.url()));
  page.on('response', res => console.log('Response:', res.status(), res.url()));

  // Step 1: Open URL
  await page.goto('https://www.lambdatest.com/selenium-playground');

  // Step 2: Click "Drag & Drop Sliders"
  await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();

  // Step 3: Locate slider (Default value 15)
  const slider = page.locator("input[type='range']").nth(2);

  await slider.fill('95');

  // Step 4: Validate value
  const rangeValue = page.locator('output#rangeSuccess').first();
  await expect(rangeValue).toHaveText('95');
  await page.screenshot({ path: 'slider-result.png' });
});