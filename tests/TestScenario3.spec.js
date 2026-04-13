import { test, expect } from '@playwright/test';

test('Test Scenario 3 - Input Form Submit', async ({ page }) => {
   page.on('console', msg => console.log('Console:', msg.text()));
  page.on('request', req => console.log('Request:', req.url()));
  page.on('response', res => console.log('Response:', res.status(), res.url()));

  await page.goto('https://www.lambdatest.com/selenium-playground');

  await page.getByRole('link', { name: 'Input Form Submit' }).click();

  await page.waitForSelector('#name');
  const nameField = page.locator('#name');
  const submitBtn = page.getByRole('button', {name: 'Submit'});
  await submitBtn.scrollIntoViewIfNeeded();
  await submitBtn.click();

  
  const validationMessage = await nameField.evaluate(el => {
    el.reportValidity();
    return el.validationMessage;
  });

  expect(validationMessage).toContain('Please fill');

  await page.screenshot({ path: 'error-state.png', fullPage: true });

  await nameField.fill('Test User');

  const emailField = page.locator('#inputEmail4');
  await emailField.fill('test@test.com');
  await page.locator('#inputPassword4').fill('Test@123');
  await page.locator('#company').fill('ABC');
  await page.locator('#websitename').fill('https://test.com');

  await page.locator('select[name="country"]').selectOption({ label: 'United States' });


  await submitBtn.click();

  await expect(page.locator('.success-msg')).toHaveText('Thanks for contacting us, we will get back to you shortly.');

});