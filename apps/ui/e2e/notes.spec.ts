import { expect, test } from '@playwright/test';
import th from '../messages/th.json' with { type: 'json' };
import en from '../messages/en.json' with { type: 'json' };

test('Notes page lists the seeded notes in Thai by default', async ({ page }) => {
  await page.goto('/notes');
  await expect(page.getByRole('heading', { name: th.Notes.title })).toBeVisible();
  await expect(page.getByText('อ่าน README ให้จบ')).toBeVisible();
});

test('language switcher changes the text and remembers the choice', async ({ page, context }) => {
  await page.goto('/notes');
  await page.getByRole('button', { name: th.LanguageSwitcher.switchTo }).click();
  await expect(page.getByRole('heading', { name: en.Notes.title })).toBeVisible();

  const cookies = await context.cookies();
  expect(cookies.find((c) => c.name === 'NEXT_LOCALE')?.value).toBe('en');

  await page.reload();
  await expect(page.getByRole('heading', { name: en.Notes.title })).toBeVisible();
});

test('an unknown NEXT_LOCALE cookie falls back to Thai', async ({ page, context }) => {
  await context.addCookies([{ name: 'NEXT_LOCALE', value: 'xx', url: 'http://localhost:3000' }]);
  await page.goto('/notes');
  await expect(page.getByRole('heading', { name: th.Notes.title })).toBeVisible();
});

test('mobile shows a hamburger button instead of the nav links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/notes');
  const menuButton = page.getByRole('button', { name: th.Navbar.openMenu });
  await expect(menuButton).toBeVisible();
  await expect(page.getByRole('navigation').getByRole('link', { name: th.Navbar.notes })).toBeHidden();

  await menuButton.click();
  await expect(page.getByRole('navigation').getByRole('link', { name: th.Navbar.notes })).toBeVisible();
});

test('desktop shows the nav links without a hamburger', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/notes');
  await expect(page.getByRole('button', { name: th.Navbar.openMenu })).toBeHidden();
  await expect(page.getByRole('navigation').getByRole('link', { name: th.Navbar.notes })).toBeVisible();
});

test('when the API is down the Notes page shows an error message, not a crash', async ({ page }) => {
  await page.goto('http://localhost:3100/notes');
  await expect(page.getByText(th.Notes.loadError)).toBeVisible();
});
