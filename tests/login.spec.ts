import { test, expect } from '@playwright/test';

test('should login and complete checkout', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill in the login credentials
  await page.waitForSelector('#username');
  await page.waitForSelector('#password');
  
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');

  // Click the sign in button and wait for navigation
  await Promise.all([
    page.waitForNavigation(),
    page.click('#signInBtn')
  ]);

  // Verify successful login by checking URL change
  await expect(page).toHaveURL(/.*shop/);

  // Add iPhone to cart
  await page.waitForSelector('.card-title');
  const cards = await page.locator('.card-title');
  const titles = await cards.allTextContents();
  const iphoneIndex = titles.findIndex(title => title.includes('iphone'));
  await page.locator('.card-footer button').nth(iphoneIndex).click();

  // Navigate to cart
  await page.locator('a.nav-link.btn.btn-primary').click();

  // Verify product in cart
  const productInCart = await page.locator('h4.media-heading').textContent();
  expect(productInCart).toContain('iphone');

  // Proceed to checkout
  await page.locator('button.btn.btn-success').click();

  // Fill checkout details
  await page.locator('.form-group input[type="text"]').fill('India');
  await page.locator('label[for="checkbox2"]').click();
  
  // Complete purchase
  await page.locator('input[value="Purchase"]').click();

  // Verify success message
  const successMessage = await page.locator('.alert-success').textContent();
  expect(successMessage).toContain('Success!');
});