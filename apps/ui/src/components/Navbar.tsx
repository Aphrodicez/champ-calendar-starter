import Link from 'next/link';

export function Navbar() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        <svg aria-hidden width="34" height="36" viewBox="0 0 34 36" fill="none">
          <rect x="1" y="5" width="32" height="30" rx="8" fill="var(--blue)" />
          <path d="M10 3v6m14-6v6" stroke="var(--orange)" strokeWidth="4" strokeLinecap="round" />
          <path d="M8 16h18M8 22h4m3 0h4m3 0h4M8 28h4m3 0h4" stroke="white" strokeWidth="2.5" />
        </svg>
        ChAMP Calendar
      </Link>
      <span className="zone">Bangkok <span>UTC+7</span></span>
    </header>
  );
}
