import { expect, test } from '@playwright/test';

test('the starter grid navigates across years and leaves event cells to students', async ({ page }) => {
  await page.goto('/practice');
  await page.getByText(/Preview the empty month grid/).click();
  const grid = page.getByRole('region', { name: 'Monthly calendar' });
  await grid.getByRole('button', { name: 'Previous month' }).click();
  await expect(grid.getByRole('heading')).toHaveText('December 2026');
  const next = grid.getByRole('button', { name: 'Next month' });
  await next.click();
  await expect(grid.locator('time')).toHaveCount(31);
  await next.click();
  await expect(grid.getByRole('heading')).toHaveText('February 2027');
  await expect(grid.locator('time')).toHaveCount(28);
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await grid.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
  }
});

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
