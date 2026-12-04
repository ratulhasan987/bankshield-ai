'use client';
import { useEffect, useState } from 'react';
import Card from '@/components/Card';
import TwinGraph from '@/components/TwinGraph';
import ScenarioPicker from '@/components/ScenarioPicker';
import { scenarios, byId, nodes } from '@/lib/data';
import { depths, maxDepth } from '@/lib/propagation';

const WAVE = ['bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-yellow-500'];

export default function Simulator() {
  const [id, setId] = useState('ransomware');
  const [step, setStep] = useState(-1);
  const s = scenarios.find(x => x.id === id)!;
  const d = depths(s.root);
  const max = maxDepth(d);
  const running = step >= 0 && step < max;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep(v => v + 1), 1100);
    return () => clearTimeout(t);
  }, [step, running]);

  const hit = Object.keys(d)
    .filter(k => d[k] <= step)
    .map(byId);
  const services = hit.filter(n => n.svc).length;
  const loss = step < 0 ? 0 : (s.loss * hit.length) / Object.keys(d).length;
  const status =
    step < 0
      ? ['Ready', 'text-mute']
      : running
        ? ['Attack in progress', 'text-red-400']
        : ['Simulation complete', 'text-amber-300'];

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold text-white">Attack simulator</h1>
        <p className="mt-1 text-sm text-mute">
          Choose an incident and run it against the fictional bank. Nothing real
          is touched.
        </p>
      </div>
      <ScenarioPicker
        value={id}
        onChange={v => {
          setId(v);
          setStep(-1);
        }}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card
          className="lg:col-span-2"
          title={s.name}
          right={
            <div className="flex gap-2">
              <button
                disabled={running}
                onClick={() => setStep(0)}
                className="rounded-lg bg-brand px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50"
              >
                {step < 0 ? 'Run simulation' : 'Replay'}
              </button>
              {step >= 0 && (
                <button
                  onClick={() => setStep(-1)}
                  className="rounded-lg border border-edge px-3 py-1.5 text-sm text-mute hover:text-white"
                >
                  Reset
                </button>
              )}
            </div>
          }
        >
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-mute">{s.desc}</span>
            <span
              className={`flex items-center gap-2 font-medium ${status[1]}`}
            >
              {running && (
                <span className="h-2 w-2 animate-ping rounded-full bg-red-500" />
              )}
              {status[0]}
            </span>
          </div>
          <div className="mb-3 h-1.5 rounded bg-edge">
            <div
              className="h-1.5 rounded bg-gradient-to-r from-red-500 to-amber-400 transition-all duration-1000"
              style={{
                width: `${step < 0 ? 0 : ((step + 1) / (max + 1)) * 100}%`,
              }}
            />
          </div>
          <TwinGraph depth={d} step={step} />
        </Card>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Hit', `${hit.length}/${nodes.length}`],
              ['Services down', `${services}/4`],
              ['Loss / hr', `${loss.toFixed(1)}M`],
            ].map(([t, v]) => (
              <Card key={t} className="!p-3 text-center">
                <p className="text-xs text-mute">{t}</p>
                <p className="mt-1 text-lg font-semibold text-white">{v}</p>
              </Card>
            ))}
          </div>
          <Card title="Attack timeline">
            {step < 0 ? (
              <p className="text-sm text-mute">
                Run the simulation to watch the attack spread through
                dependencies.
              </p>
            ) : (
              <ol className="space-y-3">
                {Array.from({ length: step + 1 }, (_, w) => (
                  <li key={w} className="fade-in flex gap-3 text-sm">
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${WAVE[Math.min(w, 3)]}`}
                    />
                    <div>
                      <p className="text-white">
                        {w === 0
                          ? 'Initial compromise'
                          : `Wave ${w}: spreads to dependents`}
                      </p>
                      <p className="text-mute">
                        {Object.keys(d)
                          .filter(k => d[k] === w)
                          .map(k => byId(k).label)
                          .join(', ')}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
