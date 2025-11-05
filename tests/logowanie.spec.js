import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/login');

  await page.locator('[data-qa="login-email"]').fill('karolina@gmail.com');
  await page.locator('[data-qa="login-password"]').fill('Karolina12345');
  await page.locator('[data-qa="login-button"]').click();
  await expect(page.getByText('Logged in as test2')).toBeVisible();