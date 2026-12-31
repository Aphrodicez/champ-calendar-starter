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

test('Notes stays in English and the brand returns to the calendar', async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: 'NEXT_LOCALE', value: 'th', url: baseURL! }]);
  await page.goto('/notes');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { name: 'Example notes' })).toBeVisible();
  await page.locator('header a[href="/"]').click();
  await expect(page).toHaveURL('/');
});

test('when the API is down the Notes page shows an error message, not a crash', async ({ page }) => {
  await page.goto('http://localhost:3100/notes');
  await expect(page.getByText('Could not load notes. Check that the API and database are running, then refresh.')).toBeVisible();
});
