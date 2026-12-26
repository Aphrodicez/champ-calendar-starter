import { expect, test } from '@playwright/test';

for (const width of [375, 1280]) {
  test('English workshop guide fits at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page).toHaveTitle('ChAMP Calendar');
    // Students customize this heading in step 2.
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/\S/);
    await expect(page.getByRole('heading', { name: 'Workshop plan' })).toBeVisible();
    await page.getByText('Test and demonstrate').click();
    await expect(page.getByText(/Run Vitest and Playwright/)).toBeVisible();
    await page.getByText('Optional bonus: Deploy online').click();
    await expect(page.getByText(/Follow docs\/deployment.md/)).toBeVisible();
    if (width === 375) await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
