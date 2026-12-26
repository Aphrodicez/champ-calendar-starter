import type { ComponentProps } from 'react';
import { useTranslations } from 'next-intl';

export function Field({ label, ...props }: ComponentProps<'input'> & { label: string }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input {...props} className="mt-1 block min-w-0 w-full rounded-lg border border-slate-300 bg-white p-3 focus:outline-teal-700" />
    </label>
  );
}

export function Button(props: ComponentProps<'button'>) {
  return <button type="button" {...props} className="cursor-pointer rounded-lg bg-teal-800 px-5 py-3 font-medium text-white hover:bg-teal-900 disabled:opacity-50" />;
}

export function Loading() {
  const t = useTranslations('Events');
  return <div role="status" className="h-24 animate-pulse rounded-xl bg-slate-200"><span className="sr-only">{t('loading')}</span></div>;
}

export function Empty() {
  const t = useTranslations('Events');
  return <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center">{t('empty')}</p>;
}

export function ErrorMessage({ message }: { message: string }) {
  return <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{message}</p>;
}
