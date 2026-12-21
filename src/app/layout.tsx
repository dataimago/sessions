import type { Metadata } from 'next';
import Link from 'next/link';
import { JetBrains_Mono, Josefin_Sans, Noto_Sans } from 'next/font/google';

import { AiMonogram } from '@/components/ai-monogram';

import './globals.css';

const display = Josefin_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-next-display', display: 'swap' });
const sans = Noto_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], style: ['normal', 'italic'], variable: '--font-next-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-next-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Session library', template: '%s · Session library' },
  description: 'The shared, citable materials of conference sessions, for people and for AI agents.',
  metadataBase: new URL(process.env.SESSIONS_ORIGIN ?? 'http://localhost:3000'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${sans.className}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">Skip to content</a>
        <header className="bg-ink-900 text-paper-50">
          <div className="page flex items-center justify-between gap-4 py-3">
            <Link href="/" className="chrome-link flex items-center gap-3">
              <AiMonogram />
              <span className="font-display text-xl font-semibold leading-none tracking-tight">Session library</span>
            </Link>
            <span className="text-sm text-ink-200">dataimago</span>
          </div>
        </header>
        <main id="main" className="flex-1 py-8 sm:py-10">{children}</main>
        <footer className="bg-ink-900 text-ink-200">
          <div className="page grid gap-6 py-8 text-sm leading-relaxed sm:grid-cols-[1fr_auto] sm:gap-12">
            <p className="max-w-md">
              Materials are shared with their authors&apos; permission and pinned to the public repository they chose to
              share. Read-only.
            </p>
            <nav aria-label="For AI agents">
              <p className="font-display font-semibold text-paper-50">For AI agents</p>
              <ul className="mt-1 space-y-1">
                <li><a href="/llms.txt" className="chrome-link chrome-link-text">llms.txt</a></li>
                <li><a href="/api/openapi.json" className="chrome-link chrome-link-text">OpenAPI</a></li>
                <li>MCP at <code className="font-mono text-xs text-paper-50">/api/mcp</code></li>
              </ul>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
