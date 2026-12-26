import { expect, test } from '@playwright/test';
import th from '../messages/th.json' with { type: 'json' };
import en from '../messages/en.json' with { type: 'json' };

for (const width of [375, 1280]) {
  test('Assignment guide fits at ' + width + 'px and switches languages', async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: th.Workshop.title })).toBeVisible();
    await page.getByText(th.Workshop.s5).click();
    await expect(page.getByText(th.Workshop.d5)).toBeVisible();
    await page.getByText(th.Workshop.s6).click();
    await expect(page.getByText(th.Workshop.d6)).toBeVisible();
    if (width === 375) await page.getByRole('button', { name: th.Navbar.openMenu }).click();
    await page.getByRole('button', { name: th.LanguageSwitcher.switchTo }).click();
    await expect(page.getByRole('heading', { name: en.Workshop.title })).toBeVisible();
    await expect(page.getByText(en.Workshop.s6)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
