'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Brand } from './brand';
import { GlareHover } from './ui/glare-hover';
import { InteractiveHoverButton } from './ui/interactive-hover-button';
import { AnimatedThemeToggler } from './ui/animated-theme-toggler';

const links = [ ['About','/about'], ['People','/team'], ['Events','/events'], ['Work','/projects'], ['Resources','/resources'] ];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const savedTheme = window.localStorage.getItem('chea-theme');
    const isDark = savedTheme === 'dark';
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);
  function handleThemeChange(theme: 'light' | 'dark') {
    const isDark = theme === 'dark';
    setDark(isDark);
    window.localStorage.setItem('chea-theme', theme);
  }
  return <header className="site-header-wrap"><nav className="site-header" aria-label="Main navigation">
    <Brand />
    <div className="desktop-nav">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div>
    <AnimatedThemeToggler theme={dark ? 'dark' : 'light'} onThemeChange={handleThemeChange} className="theme-toggle" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} title={`Switch to ${dark ? 'light' : 'dark'} mode`} duration={500} variant="circle" />
    <Link className="nav-cta" href="/contact">Get in touch</Link>
    <InteractiveHoverButton className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X size={18}/> : <Menu size={18}/>}</InteractiveHoverButton>
  </nav>{open && <div className="mobile-nav">{links.map(([label, href]) => <GlareHover key={href} className="mobile-nav-item" width="100%" background="transparent" color={dark ? '#4cff6d' : '#E06D3B'} opacity={0.35}><Link href={href} onClick={() => setOpen(false)}>{label}</Link></GlareHover>)}<GlareHover className="mobile-nav-item" width="100%" background="transparent" color={dark ? '#FF8A4C' : '#E06D3B'} opacity={0.35}><Link href="/contact" onClick={() => setOpen(false)}>Get in touch </Link></GlareHover></div>}</header>;
}
