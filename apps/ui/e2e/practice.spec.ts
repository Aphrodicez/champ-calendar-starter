import { expect, test } from '@playwright/test';

test('practice uses a real cookie and checks the identity before and after logout', async ({ page }) => {
  await page.goto('/practice');
  const result = page.getByRole('status');
  const me = page.getByRole('button', { name: 'Who am I?' });
  await me.click();
  await expect(result).toContainText('/auth/me → 401');
  await page.getByLabel('Email').fill('a@example.com');
  await page.getByLabel('Password').fill('demo'.repeat(3));
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(result).toContainText('/auth/login → 200');
  await expect(result).not.toContainText('password');
  await page.reload();
  await me.click();
  await expect(result).toContainText('a@example.com');
  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(result).toContainText('/auth/logout → 204');
  await me.click();
  await expect(result).toContainText('/auth/me → 401');
});
