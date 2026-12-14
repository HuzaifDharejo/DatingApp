import { expect, test } from '@playwright/test';

test('shows the welcome page and opens registration without browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Find your Match' })).toBeVisible();
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.locator('app-register form')).toBeVisible();
  expect(errors).toEqual([]);
});
