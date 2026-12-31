import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { MotionLayer } from '@/components/motion-layer';
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: { default: 'ChEA — Chemical Engineering Association | NIT Calicut', template: '%s | ChEA NITC' },
  description: 'The Student Association of the Alchemists of NIT Calicut.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={cn("font-sans", inter.variable)}><body><MotionLayer /><SiteHeader />{children}<SiteFooter /></body></html>;
}
