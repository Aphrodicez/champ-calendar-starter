'use client';

import { Button, ErrorMessage, Field } from './Fields';

type Props = {
  onLogin: (email: string, password: string) => void;
  pending: boolean;
  error?: string;
};

// In step 17 the parent supplies the login request.
export function LoginForm({ onLogin, pending, error }: Props) {
  return (
    <form className="mx-auto grid max-w-sm gap-4 rounded-2xl border border-slate-200 bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        onLogin(String(data.get('email')), String(data.get('password')));
      }}>
      <h2 className="text-xl font-semibold">Log in</h2>
      <Field label="Email" name="email" type="email" autoComplete="username" required />
      <Field label="Password" name="password" type="password" autoComplete="current-password" minLength={8} required />
      {error && <ErrorMessage message={error} />}
      <Button disabled={pending} type="submit">{pending ? 'Logging in…' : 'Log in'}</Button>
    </form>
  );
}
