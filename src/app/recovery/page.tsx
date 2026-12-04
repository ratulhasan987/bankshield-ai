'use client';
import { useState } from 'react';
import Card from '@/components/Card';
import ScenarioPicker from '@/components/ScenarioPicker';
import { scenarios, recoveryPlan } from '@/lib/data';

export default function Recovery() {
  const [id, setId] = useState('ransomware');
  const s = scenarios.find((x) => x.id === id)!;
  const steps = recoveryPlan(s.root);
  let t = 0;
  const total = steps.reduce((a, b) => a + b.min, 0);
  return (
    <>
      <div><h1 className="text-2xl font-semibold text-white">Recovery planner</h1><p className="mt-1 text-sm text-mute">A suggested restore order based on criticality, dependencies and recovery targets.</p></div>
      <ScenarioPicker value={id} onChange={setId} />
      <Card title={`${s.name} recovery plan`} right={<span className="text-sm text-cyan2">Total {Math.floor(total / 60)}h {total % 60}m</span>}>
        <ol className="space-y-4">
          {steps.map((st, i) => {
            t += st.min;
            return (
              <li key={st.title} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/20 text-sm text-brand">{i + 1}</span>
                <div className="flex-1"><p className="font-medium text-white">{st.title}</p><p className="text-sm text-mute">{st.why}</p></div>
                <div className="text-right text-sm"><p className="text-white">{st.min} min</p><p className="text-mute">done at +{t} min</p></div>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 rounded-lg border border-edge p-3 text-sm text-mute">This plan is a recommendation. A human must approve each step before anything is restored.</p>
      </Card>
    </>
  );
}
