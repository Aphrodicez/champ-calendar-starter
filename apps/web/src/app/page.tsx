import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function HomePage() {
  const t = await getTranslations('Home');
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-slate-600">{t('description')}</p>
      <Link href="/notes" className="inline-block rounded-md bg-slate-900 px-4 py-2 text-white">
        {t('goToNotes')}
      </Link>
    </section>
  );
}
