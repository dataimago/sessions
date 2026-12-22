import type { Metadata } from 'next';
import { JetBrains_Mono, Josefin_Sans, Noto_Sans } from 'next/font/google';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

import './globals.css';

const display = Josefin_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-next-display', display: 'swap' });
const sans = Noto_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'], variable: '--font-next-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-next-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Sessions', template: '%s · Sessions' },
  description: 'The shared, citable materials of conference sessions, for people and for AI agents.',
  metadataBase: new URL(process.env.SESSIONS_ORIGIN ?? 'http://localhost:3000'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${sans.className}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main" className="flex-1 py-8 sm:py-10">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
