'use client';
import { useEffect, useState } from 'react';
import Card from '@/components/Card';
import TwinGraph from '@/components/TwinGraph';
import ScenarioPicker from '@/components/ScenarioPicker';
import { scenarios, nodes, byId, impact } from '@/lib/data';
import { maxDepth } from '@/lib/propagation';
import { spread, protect, standby } from '@/lib/isolation';

const PHASES = ['Detect', 'Isolate', 'Protect', 'Verify', 'Reconnect'];
const LEGEND = [
  ['#ef4444', 'Compromised'],
  ['#22c55e', 'Protected'],
  ['#22d3ee', 'Running on standby'],
  ['#f59e0b', 'Degraded'],
];

export default function Simulator() {
  const [id, setId] = useState('ransomware');
  const [iso, setIso] = useState(true);
  const [step, setStep] = useState(-1);
  const s = scenarios.find(x => x.id === id)!;
  const wave = spread(s.root);
  const d = iso ? { [s.root]: 0 } : wave;
  const last = iso ? 3 : maxDepth(d);
  const running = step >= 0 && step < last;
  const done = iso && step === 4;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep(v => v + 1), 1100);
    return () => clearTimeout(t);
  }, [step, running]);

  const svcs = nodes.filter(n => n.svc);
  const hitIds = Object.keys(d).filter(k => d[k] <= step);
  const compromised = step < 0 || done ? 0 : hitIds.length;
  const failover = standby.has(s.root);
  const isoDown = failover
    ? 0
    : svcs.filter(n => impact(s.root).has(n.id)).length;
  const down =
    step < 0 || done
      ? 0
      : iso
        ? step >= 2
          ? isoDown
          : 0
        : hitIds.filter(k => byId(k).svc).length;
  const noIsoDown = svcs.filter(n => n.id in wave).length;
  const status =
    step < 0
      ? 'Ready'
      : done
        ? 'Reconnected after approval'
        : iso
          ? step === 3
            ? 'Waiting for human approval'
            : `${PHASES[step]}...`
          : running
            ? 'Attack spreading freely'
            : 'Network overrun';
  const reset = () => setStep(-1);

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold text-white">Attack simulator</h1>
        <p className="mt-1 text-sm text-mute">
          Isolate the threat, protect the network, keep the services running.
          Fictional bank only.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <ScenarioPicker
          value={id}
          onChange={v => {
            setId(v);
            reset();
          }}
        />
        <button
          onClick={() => {
            setIso(!iso);
            reset();
          }}
          aria-pressed={iso}
          className={`ml-auto rounded-full border px-4 py-1.5 text-sm font-medium ${iso ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300' : 'border-red-500 bg-red-500/15 text-red-300'}`}
        >
          Auto-isolation: {iso ? 'ON' : 'OFF'}
        </button>
      </div>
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
                  onClick={reset}
                  className="rounded-lg border border-edge px-3 py-1.5 text-sm text-mute hover:text-white"
                >
                  Reset
                </button>
              )}
            </div>
          }
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-mute">{s.desc}</span>
            <span
              className={`font-medium ${step < 0 ? 'text-mute' : done ? 'text-emerald-300' : 'text-amber-300'}`}
            >
              {status}
            </span>
          </div>
          {iso ? (
            <ol className="mb-3 flex flex-wrap gap-2">
              {PHASES.map((p, i) => (
                <li
                  key={p}
                  className={`rounded-full px-3 py-1 text-xs transition ${i <= step ? 'bg-emerald-500/20 text-emerald-300' : 'bg-edge text-mute'}`}
                >
                  {i + 1}. {p}
                </li>
              ))}
            </ol>
          ) : (
            <p className="mb-3 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-300">
              Isolation is OFF. Watch the attack travel across the whole
              network.
            </p>
          )}
          <TwinGraph
            depth={done ? undefined : d}
            step={step}
            cut={iso && step >= 1 && !done ? s.root : undefined}
            tint={iso && step >= 2 && !done ? protect(s.root) : undefined}
          />
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-mute">
            {LEGEND.map(([c, t]) => (
              <span key={t} className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: c }}
                />
                {t}
              </span>
            ))}
          </div>
          {iso && step === 3 && !running && (
            <button
              onClick={() => setStep(4)}
              className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
            >
              Approve reconnect (human approval)
            </button>
          )}
        </Card>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Compromised', `${compromised}/${nodes.length}`],
              ['Services down', `${down}/${svcs.length}`],
            ].map(([t, v]) => (
              <Card key={t} className="!p-3 text-center">
                <p className="text-xs text-mute">{t}</p>
                <p className="mt-1 text-lg font-semibold text-white">{v}</p>
              </Card>
            ))}
          </div>
          <Card title="Without vs with isolation">
            {[
              [
                'Without isolation',
                Object.keys(wave).length,
                noIsoDown,
                'bg-red-500',
              ],
              ['With BankShield AI', 1, isoDown, 'bg-emerald-500'],
            ].map(([t, c, sv, col]) => (
              <div key={t as string} className="mb-4 text-sm last:mb-0">
                <div className="mb-1 flex justify-between">
                  <span className="text-white">{t}</span>
                  <span className="text-mute">
                    {c as number} compromised · {sv as number} services down
                  </span>
                </div>
                <div className="h-2 rounded bg-edge">
                  <div
                    className={`h-2 rounded ${col}`}
                    style={{
                      width: `${((c as number) / nodes.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
            <p className="mt-3 text-xs text-mute">
              {failover
                ? 'Standby copy takes over, so dependent services keep running.'
                : 'No standby for this component, so dependent services run in degraded mode.'}
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
