import './globals.css';
import type { Metadata } from 'next';
import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = { title: 'BankShield AI', description: 'Banking cyber resilience and recovery simulation platform (static mockup)' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Sidebar />
        <main className="min-h-screen md:ml-60">
          <div className="no-print flex items-center justify-between border-b border-edge px-6 py-3">
            <span className="text-sm text-mute">Fictional Bank · Security Operations Center</span>
            <span className="rounded-md bg-brand/15 px-2 py-1 text-xs text-brand">Static mockup</span>
          </div>
          <div className="mx-auto max-w-6xl space-y-6 p-6">{children}</div>
        </main>
      </body>
    </html>
  );
}
