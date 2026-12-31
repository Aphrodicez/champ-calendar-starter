import { expect, test } from '@playwright/test';
import { loginAs } from './auth';

test('the browser and the API fixture can act as different users', async ({ page, request }) => {
  expect((await request.get('/backend/auth/me')).status()).toBe(401);
  await loginAs(page.request, 'a');
  await loginAs(request, 'b');
  const me = await page.request.get('/backend/auth/me');
  expect(await me.json()).toEqual({ id: expect.any(Number), email: 'a@example.com' });
  expect(await (await request.get('/backend/auth/me')).json()).toEqual({
    id: expect.any(Number), email: 'b@example.com',
  });
  const session = (await page.context().cookies()).find(c => c.name === 'session');
  expect(session?.httpOnly).toBe(true);
  const bearer = await request.get('/backend/auth/me', {
    headers: { Authorization: 'Bearer ' + session?.value },
  });
  expect(await bearer.json()).toEqual({ id: expect.any(Number), email: 'a@example.com' });
  expect((await request.post('/backend/auth/logout')).status()).toBe(204);
  expect((await request.get('/backend/auth/me')).status()).toBe(401);
  expect((await page.request.get('/backend/auth/me')).status()).toBe(200);
});

test('registration validates fields, hides credentials and rejects duplicate emails', async ({ request }) => {
  const data = { email: crypto.randomUUID() + '@example.com', password: 'x'.repeat(12) };
  const path = '/backend/auth/register';
  expect((await request.post(path, { data: { ...data, id: 1 } })).status()).toBe(400);
  const created = await request.post(path, { data });
  expect(created.status()).toBe(201);
  expect(await created.json()).toEqual({ id: expect.any(Number), email: data.email });
  expect((await request.post(path, { data })).status()).toBe(409);
});
