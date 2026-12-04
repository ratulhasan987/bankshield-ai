'use client';
import { useState } from 'react';
import Card from '@/components/Card';
import ScenarioPicker from '@/components/ScenarioPicker';
import { scenarios, impact, byId, recoveryPlan } from '@/lib/data';

export default function Reports() {
  const [id, setId] = useState('ransomware');
  const s = scenarios.find((x) => x.id === id)!;
  const hit = [...impact(s.root)].map(byId);
  const steps = recoveryPlan(s.root);
  const sec = (t: string, c: React.ReactNode) => (<div><h3 className="mb-1 font-semibold text-white">{t}</h3><div className="text-sm">{c}</div></div>);
  return (
    <>
      <div className="no-print flex items-end justify-between">
        <div><h1 className="text-2xl font-semibold text-white">Incident reports</h1><p className="mt-1 text-sm text-mute">Generated from the simulation and recovery plan.</p></div>
        <button onClick={() => window.print()} className="rounded-lg bg-brand px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-500">Export PDF</button>
      </div>
      <ScenarioPicker value={id} onChange={setId} />
      <Card title={`BankShield AI incident report: ${s.name}`}>
        <div className="space-y-5">
          {sec('Overview', s.desc + ' Simulated on a fictional bank.')}
          {sec('Affected infrastructure', hit.map((n) => n.label).join(', '))}
          {sec('Impacted banking services', hit.filter((n) => n.svc).map((n) => n.label).join(', ') || 'None')}
          {sec('Business impact', `Estimated loss of BDT ${s.loss}M per hour while services stay down.`)}
          {sec('Recovery timeline', <ol className="list-decimal pl-5">{steps.map((x) => <li key={x.title}>{x.title} ({x.min} min)</li>)}</ol>)}
          {sec('Lessons learned', 'Isolate the database tier earlier, test backup restores monthly, and rehearse the recovery order with the operations team.')}
        </div>
      </Card>
    </>
  );
}
