'use client';
import { useState } from 'react';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import TwinGraph from '@/components/TwinGraph';
import { byId, edges, level } from '@/lib/data';

export default function DigitalTwin() {
  const [sel, setSel] = useState('core');
  const n = byId(sel);
  const deps = edges.filter(([a]) => a === sel).map(([, b]) => byId(b).label);
  const users = edges.filter(([, b]) => b === sel).map(([a]) => byId(a).label);
  return (
    <>
      <div><h1 className="text-2xl font-semibold text-white">Digital twin</h1><p className="mt-1 text-sm text-mute">Select a component to see what it relies on and what relies on it.</p></div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2"><TwinGraph selected={sel} onSelect={setSel} /></Card>
        <Card title={n.label} right={<Badge label={level(n.risk)} />}>
          <p className="text-sm">{n.note}</p>
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="text-mute">Risk score</dt><dd className="text-white">{n.risk} / 100</dd></div>
            <div><dt className="text-mute">Recovery time objective</dt><dd className="text-white">{n.rto} min</dd></div>
            <div><dt className="text-mute">Depends on</dt><dd className="text-white">{deps.join(', ') || 'Nothing upstream'}</dd></div>
            <div><dt className="text-mute">Needed by</dt><dd className="text-white">{users.join(', ') || 'Customers directly'}</dd></div>
          </dl>
        </Card>
      </div>
    </>
  );
}
