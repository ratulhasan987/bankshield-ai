'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  ['/', 'Dashboard'], ['/digital-twin', 'Digital Twin'], ['/risk', 'Risk Intelligence'], ['/simulator', 'Attack Simulator'],
  ['/impact', 'Impact Analysis'], ['/recovery', 'Recovery Planner'], ['/reports', 'Incident Reports'],
];
export default function Sidebar() {
  const path = usePathname().replace(/\/$/, '') || '/';
  return (
    <aside className="no-print fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r border-edge bg-ink md:flex">
      <div className="px-5 py-6">
        <div className="text-lg font-bold tracking-tight text-white">BankShield <span className="text-brand">AI</span></div>
        <p className="mt-1 text-xs text-mute">Predict. Simulate. Recover.</p>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {items.map(([href, label]) => (
          <Link key={href} href={href} className={`block rounded-lg px-3 py-2 text-sm ${path === href ? 'bg-brand/15 text-white' : 'text-mute hover:bg-panel hover:text-white'}`}>{label}</Link>
        ))}
      </nav>
      <p className="px-5 py-4 text-xs text-mute">Fictional bank. Mock data only.</p>
    </aside>
  );
}
