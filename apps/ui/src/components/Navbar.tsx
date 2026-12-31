'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/notes', label: 'Example notes' },
  ...(process.env.NODE_ENV === 'development' ? [{ href: '/practice', label: 'API practice' }] : []),
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  return (
    <header className="relative z-10 border-b border-slate-200 bg-white" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="wrap flex h-17 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight" onClick={() => setOpen(false)}>
          <svg aria-hidden width="34" height="36" viewBox="0 0 34 36" fill="none">
            <rect x="1" y="5" width="32" height="30" rx="8" fill="#1768ed"/>
            <path d="M10 3v6m14-6v6" stroke="#ff792d" strokeWidth="4" strokeLinecap="round"/>
            <path d="m12 17-5 5 5 5m10-10 5 5-5 5m-3-12-4 14" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          ChAMP Calendar
        </Link>
        <button type="button" ref={toggle} className="p-3 md:hidden"
          aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}>
          <svg aria-hidden width="22" height="22" stroke="currentColor" strokeWidth="2">
            <path d={open ? 'M4 4l14 14M4 18 18 4' : 'M1 4h20M1 11h20M1 18h20'} />
          </svg>
        </button>
        <nav id="main-nav" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col bg-white px-5 shadow-md md:static md:flex md:h-full md:flex-row md:gap-8 md:px-0 md:shadow-none`}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
