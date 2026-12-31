import { expect, type APIRequestContext } from '@playwright/test';

// page.request แชร์ cookie กับหน้าเว็บ ส่วน request เป็นคนละ session
export async function loginAs(request: APIRequestContext, account: 'a' | 'b') {
  const response = await request.post('/backend/auth/login', {
    data: { email: account + '@example.com', password: 'demo'.repeat(3) },
  });
  expect(response.status()).toBe(200);
}
