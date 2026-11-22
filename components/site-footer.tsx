import Link from 'next/link';
import { Brand } from './brand';
export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-top"><div><Brand light/><p className="footer-note">Student Association of the Alchemists<br/>of NIT Calicut.</p></div><div className="footer-links"><div><span className="eyebrow">EXPLORE</span><Link href="/about">About</Link><Link href="/team">People</Link><Link href="/events">Events</Link></div><div><span className="eyebrow">DISCOVER</span><Link href="/projects">Projects</Link><Link href="/gallery">Gallery</Link><Link href="/resources">Resources</Link><Link href="/industry">Industry</Link></div><div><span className="eyebrow">CONNECT</span><a href="#instagram">Instagram ↗</a><a href="#linkedin">LinkedIn ↗</a><Link href="/contact">Contact</Link></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ChEA · NIT Calicut</span><span>Built around curiosity.</span></div></footer>;
}
