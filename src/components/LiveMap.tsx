'use client';
import { useEffect, useState } from 'react';
import TwinGraph from '@/components/TwinGraph';
import { scenarios } from '@/lib/data';
import { depths, maxDepth } from '@/lib/propagation';

/** Loops through every scenario automatically so the dashboard always shows the story. */
export default function LiveMap() {
  const [i, setI] = useState(0);
  const [step, setStep] = useState(-1);
  const s = scenarios[i % scenarios.length];
  const d = depths(s.root);
  const max = maxDepth(d);
  useEffect(() => {
    const t = setTimeout(
      () => {
        if (step < max + 2) setStep(step + 1);
        else {
          setStep(-1);
          setI(i + 1);
        }
      },
      step < 0 ? 1200 : 1100,
    );
    return () => clearTimeout(t);
  }, [step, i, max]);
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 text-sm">
        <span className="relative flex h-2.5 w-2.5">
          <span
            className={`absolute inline-flex h-full w-full rounded-full ${step >= 0 ? 'animate-ping bg-red-500' : 'bg-emerald-500'} opacity-75`}
          />
          <span
            className={`relative inline-flex h-2.5 w-2.5 rounded-full ${step >= 0 ? 'bg-red-500' : 'bg-emerald-500'}`}
          />
        </span>
        <span className="text-white">
          {step >= 0 ? `Live demo: ${s.name} spreading` : 'All systems healthy'}
        </span>
        <span className="text-mute">· next: {s.name}</span>
      </div>
      <TwinGraph depth={d} step={step} />
    </div>
  );
}
