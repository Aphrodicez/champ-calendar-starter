'use client';

import { useTranslations } from 'next-intl';
import { Button, ErrorMessage, Field } from './Fields';

type Props = {
  onLogin: (email: string, password: string) => void;
  pending: boolean;
  error?: string;
};

// ขั้น 13 ให้ parent ส่ง onLogin ที่เรียก /backend/auth/login เข้ามา
export function LoginForm({ onLogin, pending, error }: Props) {
  const t = useTranslations('Auth');
  return (
    <form className="mx-auto grid max-w-sm gap-4 rounded-2xl border border-slate-200 bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        onLogin(String(data.get('email')), String(data.get('password')));
      }}>
      <h2 className="text-xl font-semibold">{t('login')}</h2>
      <Field label={t('email')} name="email" type="email" autoComplete="username" required />
      <Field label={t('password')} name="password" type="password" autoComplete="current-password" minLength={8} required />
      {error && <ErrorMessage message={error} />}
      <Button disabled={pending} type="submit">{pending ? t('pending') : t('login')}</Button>
    </form>
  );
}
