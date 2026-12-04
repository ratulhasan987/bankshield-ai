'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  ['/', 'Dashboard'],
  ['/digital-twin', 'Digital Twin'],
  ['/risk', 'Risk Intelligence'],
  ['/simulator', 'Attack Simulator'],
  ['/impact', 'Impact Analysis'],
  ['/recovery', 'Recovery Planner'],
  ['/reports', 'Incident Reports'],
];

export default function Sidebar() {
  const path = usePathname().replace(/\/$/, '') || '/';
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="no-print fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-edge bg-ink/95 px-4 backdrop-blur md:hidden">
        <span className="text-base font-bold text-white">
          BankShield <span className="text-brand">AI</span>
        </span>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-edge px-3 py-1.5 text-sm text-white"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </header>
      {open && (
        <div
          className="no-print fixed inset-0 z-20 bg-black/60 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-edge bg-ink pt-14 transition-transform duration-300 md:z-10 md:w-60 md:translate-x-0 md:pt-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="hidden px-5 py-6 md:block">
          <div className="text-lg font-bold tracking-tight text-white">
           <img src="/bankshield-ai-logo.png" className="h-14 w-auto" alt="BankShield AI" />
          </div>
          {/* <p className="mt-1 text-xs text-mute">Predict. Simulate. Recover.</p> */}
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3 md:py-0">
          {items.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm md:py-2 ${path === href ? 'bg-brand/15 text-white' : 'text-mute hover:bg-panel hover:text-white'}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <p className="px-5 py-4 text-xs text-mute">
          Fictional bank. Mock data only.
        </p>
      </aside>
    </>
  );
}
