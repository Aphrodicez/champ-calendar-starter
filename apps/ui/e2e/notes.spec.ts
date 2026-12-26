import { expect, test } from '@playwright/test';

test('Notes shows the saved content under an English heading', async ({ page }) => {
  const response = await page.request.get('/backend/notes');
  expect(response.ok()).toBe(true);
  const notes: { title: string }[] = await response.json();
  await page.goto('/notes');
  await expect(page.getByRole('heading', { name: 'Example notes' })).toBeVisible();
  const headings = page.getByRole('heading', { level: 2 });
  await expect(headings).toHaveCount(notes.length);
  expect((await headings.allTextContents()).sort()).toEqual(notes.map(note => note.title).sort());
});

test('navigation uses English without creating a preference cookie', async ({ page, context }) => {
  await page.goto('/');
  await page.getByRole('navigation').getByRole('link', { name: 'Example notes' }).click();
  await expect(page).toHaveURL(/\/notes$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('navigation').getByRole('button')).toHaveCount(0);
  expect((await context.cookies()).some(cookie => cookie.name === 'NEXT_LOCALE')).toBe(false);
});

test('an old language preference cannot change the interface', async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: 'NEXT_LOCALE', value: 'th', url: baseURL! }]);
  await page.goto('/notes');
  await expect(page.getByRole('heading', { name: 'Example notes' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
});

test('mobile shows a hamburger button instead of the nav links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/notes');
  const menuButton = page.getByRole('button', { name: 'Open menu' });
  await expect(menuButton).toBeVisible();
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Example notes' })).toBeHidden();

  await menuButton.click();
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Example notes' })).toBeVisible();
});

test('desktop shows the nav links without a hamburger', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/notes');
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeHidden();
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Example notes' })).toBeVisible();
});

test('when the API is down the Notes page shows an error message, not a crash', async ({ page }) => {
  await page.goto('http://localhost:3100/notes');
  await expect(page.getByText('Could not load notes. Check that the API and database are running, then refresh.')).toBeVisible();
});
