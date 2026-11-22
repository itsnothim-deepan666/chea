'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Brand } from './brand';

const links = [ ['About','/about'], ['People','/team'], ['Events','/events'], ['Work','/projects'], ['Resources','/resources'] ];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header-wrap"><nav className="site-header" aria-label="Main navigation">
    <Brand />
    <div className="desktop-nav">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div>
    <Link className="nav-cta" href="/contact">Get in touch <ArrowUpRight size={15}/></Link>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </nav>{open && <div className="mobile-nav">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/contact" onClick={() => setOpen(false)}>Get in touch ↗</Link></div>}</header>;
}
