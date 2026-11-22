import Link from 'next/link';

export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="ChEA home">
    <svg className="brand-mark" viewBox="0 0 42 42" role="img" aria-label="ChEA symbol">
      <path d="M21 2.8 38.5 12.9v16.2L21 39.2 3.5 29.1V12.9L21 2.8Z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M21 9.5v23M9.8 16l22.4 10M9.8 26l22.4-10" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="21" cy="21" r="4.2" fill="currentColor"/>
    </svg>
    <span className="brand-word">ChEA<span className="brand-period">.</span><small>NIT CALICUT</small></span>
  </Link>;
}
