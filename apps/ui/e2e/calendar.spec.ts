import { expect, test } from '@playwright/test';

for (const width of [375, 1280]) {
  test('calendar navigation at ' + width + 'px', async ({ page, context }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page).toHaveTitle('ChAMP Calendar');
    await expect(page.locator('a[href="/practice"], a[href="/notes"]')).toHaveCount(0);
    const grid = page.getByRole('region', { name: 'Monthly calendar' });
    const today = grid.locator('time[aria-current="date"]');
    const key = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date());
    await expect(today).toHaveAttribute('datetime', key);
    await grid.getByRole('button', { name: 'Next month' }).click();
    await expect(today).toHaveCount(0);
    await grid.getByRole('button', { name: 'Today' }).click();
    await expect(today).toHaveAttribute('datetime', key);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect((await context.cookies()).some(cookie => cookie.name === 'NEXT_LOCALE')).toBe(false);
  });
}
