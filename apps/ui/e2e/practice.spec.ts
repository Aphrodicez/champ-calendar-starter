import { expect, test } from '@playwright/test';
import th from '../messages/th.json' with { type: 'json' };

test('practice uses a real cookie and checks the identity before and after logout', async ({ page }) => {
  await page.goto('/practice');
  const result = page.getByRole('status');
  const me = page.getByRole('button', { name: th.Practice.me });
  await me.click();
  await expect(result).toContainText('/auth/me → 401');
  await page.getByLabel(th.Auth.email).fill('a@example.com');
  await page.getByLabel(th.Auth.password).fill('demo'.repeat(3));
  await page.getByRole('button', { name: th.Auth.login }).click();
  await expect(result).toContainText('/auth/login → 200');
  await expect(result).not.toContainText('password');
  await page.reload();
  await me.click();
  await expect(result).toContainText('a@example.com');
  await page.getByRole('button', { name: th.Practice.logout }).click();
  await expect(result).toContainText('/auth/logout → 204');
  await me.click();
  await expect(result).toContainText('/auth/me → 401');
});
