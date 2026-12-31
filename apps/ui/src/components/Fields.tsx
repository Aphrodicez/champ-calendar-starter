import type { ComponentProps } from 'react';

export function Field({ label, ...props }: ComponentProps<'input'> & { label: string }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input {...props} className="mt-1 block min-w-0 w-full rounded-lg border border-slate-300 bg-white p-3 focus:outline-blue-600" />
    </label>
  );
}

export function Button(props: ComponentProps<'button'>) {
  return <button type="button" {...props} className="primary" />;
}

export function Loading() {
  return <div role="status" className="h-24 animate-pulse rounded-xl bg-slate-200"><span className="sr-only">Loading…</span></div>;
}

export function Empty() {
  return <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center">No events yet</p>;
}

export function ErrorMessage({ message }: { message: string }) {
  return <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{message}</p>;
}
