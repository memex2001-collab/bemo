import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MethodRegistryBoot } from './registry-boot';

export const metadata: Metadata = {
  title: 'bemo – Kreativitätsmethoden interaktiv',
  description: 'App-Ökosystem für Kreativitätsmethoden: Lerne und wende Design Thinking, Brainstorming, SCAMPER und mehr an.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        <MethodRegistryBoot />
        <div className="min-h-screen">
          <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  b
                </span>
                <span className="font-bold text-gray-900 text-lg">bemo</span>
                <span className="text-xs text-gray-400 hidden sm:inline">Kreativitätsmethoden</span>
              </Link>
              <nav className="flex gap-1 text-sm">
                <Link
                  href="/"
                  className="px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Katalog
                </Link>
                <Link
                  href="/about"
                  className="px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Über
                </Link>
              </nav>
            </div>
          </header>
          <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
          <footer className="border-t border-gray-200 mt-16 py-6 text-center text-xs text-gray-400">
            bemo &middot; App-Ökosystem für Kreativitätsmethoden
          </footer>
        </div>
      </body>
    </html>
  );
}
