'use client';
import { useEffect, useState } from 'react';
import ScenarioPicker from '@/components/ScenarioPicker';
import TwinGraph from '@/components/TwinGraph';
import { scenarios, nodes, byId, level, recoveryPlan } from '@/lib/data';
import { depths } from '@/lib/propagation';

const chip: Record<string, string> = {
  Root: 'bg-red-100 text-red-700',
  Impacted: 'bg-amber-100 text-amber-800',
  Healthy: 'bg-emerald-100 text-emerald-700',
  Critical: 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-yellow-100 text-yellow-800',
  Low: 'bg-emerald-100 text-emerald-700',
};
const Chip = ({ l }: { l: string }) => (
  <span className={`rounded px-2 py-0.5 text-xs font-medium ${chip[l]}`}>
    {l}
  </span>
);
const H = ({ n, t }: { n: number; t: string }) => (
  <h2 className="mb-3 mt-8 border-b border-slate-300 pb-1 text-base font-semibold text-slate-900 [break-after:avoid]">
    {n}. {t}
  </h2>
);
const th = 'px-3 py-2 font-semibold text-slate-700',
  td = 'border-t border-slate-200 px-3 py-2';

export default function Reports() {
  const [id, setId] = useState('ransomware');
  const [date, setDate] = useState('');
  useEffect(
    () =>
      setDate(
        new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
      ),
    [],
  );

  const s = scenarios.find(x => x.id === id)!;
  const root = byId(s.root);
  const d = depths(s.root);
  const hit = nodes.filter(n => n.id in d).sort((a, b) => d[a.id] - d[b.id]);
  const svcs = nodes.filter(n => n.svc);
  const steps = recoveryPlan(s.root);
  const total = steps.reduce((a, b) => a + b.min, 0);
  const maxRto = Math.max(...hit.map(n => n.rto));
  const exposure = ((s.loss * total) / 60).toFixed(1);
  const sev = hit.length > 7 ? 'Critical' : hit.length > 4 ? 'High' : 'Medium';
  const waves = Math.max(...Object.values(d)) + 1;
  let t = 0;
  const kpis = [
    ['Severity', sev],
    ['Components hit', `${hit.length} of ${nodes.length}`],
    ['Services down', `${hit.filter(n => n.svc).length} of ${svcs.length}`],
    ['Est. exposure', `BDT ${exposure}M`],
  ];
  const recs = [
    `Segment ${root.label} from general network access and enforce least-privilege access.`,
    'Keep an immutable backup copy and test a full restore every month.',
    'Add monitoring that detects early signs of this incident type and alerts the on-call team.',
    'Rehearse the recovery order below with the operations team twice a year.',
  ];

  return (
    <>
      <div className="no-print flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Incident reports
          </h1>
          <p className="mt-1 text-sm text-mute">
            Formal report generated from the simulation and recovery plan.
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
        >
          Export PDF
        </button>
      </div>
      <ScenarioPicker value={id} onChange={setId} />

      <article className="report-dark mx-auto w-full max-w-6xl rounded-xl bg-white p-5 text-sm leading-relaxed text-slate-700 shadow-xl sm:p-10 print:max-w-none print:rounded-none print:p-0 print:shadow-none">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-slate-900 pb-4">
          <div>
            <p className="text-xl font-bold tracking-tight text-slate-900">
              BankShield <span className="text-blue-600">AI</span>
            </p>
            <p className="text-xs text-slate-500">
              Cyber Resilience and Recovery Simulation Platform
            </p>
          </div>
          <dl className="text-xs text-slate-600">
            <div className="flex gap-2">
              <dt className="font-semibold">Report ID:</dt>
              <dd>BSA-{id.toUpperCase()}-001</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold">Date:</dt>
              <dd>{date || '-'}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold">Classification:</dt>
              <dd>Confidential (simulation)</dd>
            </div>
          </dl>
        </header>

        <h1 className="mt-6 text-2xl font-bold text-slate-900">
          Incident Analysis Report: {s.name}
        </h1>
        <p className="mt-1 text-slate-500">
          Fictional bank infrastructure · Simulated incident · Recommendation
          only
        </p>

        <H n={1} t="Executive summary" />
        <p>
          A simulated {s.name.toLowerCase()} incident ({s.desc.toLowerCase()})
          spreads through system dependencies in {waves} waves and affects{' '}
          {hit.length} of {nodes.length} components, including{' '}
          {hit.filter(n => n.svc).length} customer-facing services. Full
          restoration is estimated at {Math.floor(total / 60)}h {total % 60}m,
          with an estimated financial exposure of BDT {exposure}M.
        </p>
        <div className="avoid-break mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {kpis.map(([k, v]) => (
            <div
              key={k}
              className="rounded-lg border border-slate-200 bg-slate-50 p-3"
            >
              <p className="text-xs text-slate-500">{k}</p>
              <p className="mt-1 text-base font-semibold text-slate-900">{v}</p>
            </div>
          ))}
        </div>

        <H n={2} t="Incident details" />
        <dl className="avoid-break grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {[
            ['Incident type', s.name],
            ['Root cause component', root.label],
            [
              'Root component risk score',
              `${root.risk} / 100 (${level(root.risk)})`,
            ],
            ['Severity', sev],
            ['Estimated loss rate', `BDT ${s.loss}M per hour`],
            ['Environment', 'Fictional bank, mock data'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="flex justify-between gap-3 border-b border-slate-200 pb-1"
            >
              <dt className="text-slate-500">{k}</dt>
              <dd className="text-right font-medium text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>

        <H n={3} t="Attack propagation" />
        <div className="avoid-break overflow-x-auto rounded-lg bg-[#070d1c] p-2">
          <TwinGraph depth={d} step={99} />
        </div>
        <ol className="mt-3 space-y-1">
          {Array.from({ length: waves }, (_, w) => (
            <li key={w}>
              <span className="font-semibold text-slate-900">
                {w === 0 ? 'Initial compromise' : `Wave ${w}`}:
              </span>{' '}
              {hit
                .filter(n => d[n.id] === w)
                .map(n => n.label)
                .join(', ')}
            </li>
          ))}
        </ol>

        <H n={4} t="Affected components" />
        <div className="avoid-break overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className={th}>Component</th>
                <th className={th}>Status</th>
                <th className={th}>Wave</th>
                <th className={th}>Risk</th>
                <th className={th}>RTO</th>
              </tr>
            </thead>
            <tbody>
              {nodes.map(n => (
                <tr key={n.id}>
                  <td className={`${td} font-medium text-slate-900`}>
                    {n.label}
                  </td>
                  <td className={td}>
                    <Chip
                      l={
                        n.id === s.root
                          ? 'Root'
                          : n.id in d
                            ? 'Impacted'
                            : 'Healthy'
                      }
                    />
                  </td>
                  <td className={td}>{n.id in d ? d[n.id] : '-'}</td>
                  <td className={td}>
                    {n.risk}{' '}
                    <span className="text-slate-400">({level(n.risk)})</span>
                  </td>
                  <td className={td}>{n.rto} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <H n={5} t="Impacted banking services" />
        <ul className="avoid-break grid gap-2 sm:grid-cols-2">
          {svcs.map(n => {
            const down = n.id in d;
            return (
              <li
                key={n.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2"
              >
                <span>{n.label}</span>
                <span
                  className={`text-xs font-semibold ${down ? 'text-red-600' : 'text-emerald-600'}`}
                >
                  {down ? 'Unavailable' : 'Available'}
                </span>
              </li>
            );
          })}
        </ul>

        <H n={6} t="Business impact" />
        <p>
          While services stay down the bank loses an estimated BDT {s.loss}M per
          hour. Over the {Math.floor(total / 60)}h {total % 60}m recovery window
          this is about BDT {exposure}M, before reputational and regulatory
          costs. About {(hit.length * 41).toLocaleString()}k customers could be
          affected (synthetic estimate).
        </p>
        <p className="mt-2">
          The longest component recovery target is {maxRto} minutes. Estimated
          end-to-end restoration is {total} minutes, which{' '}
          {total > maxRto
            ? `exceeds that target by ${total - maxRto} minutes`
            : 'meets that target'}
          .
        </p>

        <H n={7} t="Recovery plan" />
        <div className="avoid-break overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className={th}>Step</th>
                <th className={th}>Action</th>
                <th className={th}>Reason</th>
                <th className={th}>Duration</th>
                <th className={th}>Done at</th>
              </tr>
            </thead>
            <tbody>
              {steps.map((st, i) => {
                t += st.min;
                return (
                  <tr key={st.title}>
                    <td className={td}>{i + 1}</td>
                    <td className={`${td} font-medium text-slate-900`}>
                      {st.title}
                    </td>
                    <td className={td}>{st.why}</td>
                    <td className={td}>{st.min} min</td>
                    <td className={td}>+{t} min</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          This plan is a recommendation. A human must approve each step before
          any restore action.
        </p>

        <H n={8} t="Recommendations" />
        <ul className="list-disc space-y-1 pl-5">
          {recs.map(r => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <H n={9} t="Lessons learned" />
        <p>
          Dependency mapping showed that {root.label} sits upstream of{' '}
          {hit.length - 1} other components. Isolating it early limits spread,
          and verified backups shorten recovery. Practising the restore order
          reduces both downtime and financial exposure.
        </p>

        <section className="avoid-break mt-10 grid gap-6 sm:grid-cols-3">
          {[
            'Prepared by',
            'Reviewed by (Security lead)',
            'Approved by (Operations head)',
          ].map(r => (
            <div key={r}>
              <div className="h-10 border-b border-slate-400" />
              <p className="mt-1 text-xs text-slate-500">{r}</p>
            </div>
          ))}
        </section>
        <footer className="mt-8 border-t border-slate-200 pt-3 text-xs text-slate-500">
          Generated by BankShield AI from a simulation on fictional
          infrastructure. No real bank systems or customer data were used.
          Figures are illustrative estimates, not predictions.
        </footer>
      </article>
    </>
  );
}
