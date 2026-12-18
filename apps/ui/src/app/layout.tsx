import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { Navbar } from '@/components/Navbar';
import { WakeBanner } from '@/components/WakeBanner';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Metadata');
  return { title: t('title') };
}

// Layout ที่ทุกหน้าใช้ร่วมกัน: Navbar อยู่บนสุด เนื้อหาของแต่ละหน้าอยู่ใน children
export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const locale = await getLocale();
  return (
    <html lang={locale} className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <NextIntlClientProvider>
          <WakeBanner />
          <Navbar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
