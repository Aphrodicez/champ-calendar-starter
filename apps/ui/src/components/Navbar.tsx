'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { LanguageSwitcher } from './LanguageSwitcher';

// Navbar: desktop เห็นลิงก์เรียงกัน / มือถือ (< md) ซ่อนลิงก์ไว้หลังปุ่ม hamburger
export function Navbar() {
  const t = useTranslations('Navbar');
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/', label: t('home') },
    { href: '/notes', label: t('notes') },
  ];

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold">
          {t('brand')}
        </Link>

        <button
          type="button"
          className="rounded-md p-2 md:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? t('closeMenu') : t('openMenu')}
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden className="block text-xl leading-none">
            {open ? '✕' : '☰'}
          </span>
        </button>

        <nav
          id="main-nav"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-14 z-10 flex-col gap-2 border-b border-slate-200 bg-white px-4 py-3 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:p-0`}
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline" onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
