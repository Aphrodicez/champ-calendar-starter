import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function HomePage() {
  const t = await getTranslations('Workshop');
  const home = await getTranslations('Home');
  return (
    <section className="grid items-start gap-8 py-4 md:grid-cols-[5fr_6fr] md:py-12">
      <div className="rounded-3xl bg-teal-950 p-7 text-white md:p-10">
        <p className="font-mono text-sm tracking-widest text-teal-200">{t('label')}</p>
        <h1 className="my-6 text-4xl leading-tight font-bold">{t('title')}</h1>
        <p className="leading-7 text-teal-50">{t('intro')}</p>
        <div className="my-7 border-t border-teal-700 pt-6">
          <p className="text-xl font-semibold">{t('limit')}</p>
          <p className="mt-1 text-sm text-teal-100">{t('buffer')}</p>
        </div>
        <Link href="/notes" className="inline-block rounded-xl bg-lime-200 px-5 py-3 font-semibold text-teal-950 hover:bg-lime-100">
          {home('goToNotes')} <span aria-hidden>→</span>
        </Link>
      </div>
      <div>
        <h2 className="mb-4 text-2xl font-semibold">{t('plan')}</h2>
        {[2, 7, 8, 5, 4].map((hours, index) => (
          <details key={index} open={index === 0} className="group border-b border-slate-200 py-4">
            <summary className="flex cursor-pointer list-none items-center gap-3 font-medium">
              <span className="font-mono text-teal-700">{'ABCDE'[index]}</span>
              {t('s' + (index + 1))}
              <span className="ml-auto text-sm whitespace-nowrap text-slate-600">{t('hours', { hours })}</span>
              <span aria-hidden className="group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 pl-8 leading-7 text-slate-600">{t('d' + (index + 1))}</p>
          </details>
        ))}
        <p className="mt-6 text-sm text-slate-600">{t('guide')}</p>
      </div>
    </section>
  );
}
