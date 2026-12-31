import { hash } from 'bcryptjs';
import { loadEnv } from '../config/env.js';
import type { PrismaService } from '../prisma/prisma.service.js';
import { AuthService } from './auth.service.js';

const env = loadEnv({
  DATABASE_URL: 'postgresql://localhost/test',
  WEB_URL: 'http://localhost:3000',
  JWT_SECRET: 'x'.repeat(32),
});

it('signs the user ID and exposes only public fields', async () => {
  const user = { id: 1, email: 'a@example.com' };
  const password = 'x'.repeat(10);
  const findUnique = vi
    .fn()
    .mockResolvedValueOnce({ ...user, passwordHash: await hash(password, 4) })
    .mockResolvedValueOnce(user);
  const auth = new AuthService(
    { user: { findUnique } } as unknown as PrismaService,
    env,
  );
  const login = await auth.login({ email: user.email, password });
  expect(login.user).toEqual(user);
  expect(await auth.identify(login.token)).toEqual(user);
  expect(findUnique).toHaveBeenLastCalledWith({
    where: { id: 1 },
    select: { id: true, email: true },
  });
  await expect(auth.identify('invalid')).rejects.toMatchObject({ status: 401 });
});

it('returns the same error for missing accounts and wrong passwords', async () => {
  const findUnique = vi
    .fn()
    .mockResolvedValueOnce(null)
    .mockResolvedValueOnce({ passwordHash: await hash('x'.repeat(10), 4) });
  const auth = new AuthService(
    { user: { findUnique } } as unknown as PrismaService,
    env,
  );
  for (let i = 0; i < 2; i++) {
    await expect(
      auth.login({ email: 'a@example.com', password: 'y'.repeat(10) }),
    ).rejects.toMatchObject({
      status: 401,
      response: { code: 'INVALID_LOGIN' },
    });
  }
});
