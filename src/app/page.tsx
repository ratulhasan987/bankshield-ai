import Card from '@/components/Card';
import Badge from '@/components/Badge';
import LiveMap from '@/components/LiveMap';
import { nodes, level } from '@/lib/data';

const kpis = [
  ['Resilience score', '72 / 100', 'Up 4 this week', '4,12,8,16,14,22,26'],
  ['Critical assets', '3', 'of 11 components', '20,18,22,16,14,15,12'],
  ['Simulations run', '128', 'last 30 days', '2,6,5,12,10,18,24'],
  [
    'Ransomware recovery ETA',
    '3h 10m',
    'for the demo scenario',
    '24,22,20,16,18,12,10',
  ],
];
const feed = [
  ['bg-red-500', 'Ransomware simulation completed', '2 min ago'],
  ['bg-orange-500', 'API Gateway risk score rose to 74', '1 hour ago'],
  ['bg-emerald-500', 'Backup integrity check passed', '3 hours ago'],
  ['bg-blue-500', 'Recovery plan approved by operations lead', 'Yesterday'],
];
const COL: Record<string, string> = {
  Critical: '#ef4444',
  High: '#f97316',
  Medium: '#eab308',
  Low: '#22c55e',
};

export default function Dashboard() {
  const top = [...nodes].sort((a, b) => b.risk - a.risk).slice(0, 5);
  const dist = ['Critical', 'High', 'Medium', 'Low'].map(
    l => [l, nodes.filter(n => level(n.risk) === l).length] as const,
  );
  let off = 0;
  return (
    <>
      <div className="fade-in">
        <h1 className="text-2xl font-semibold text-white">
          Cyber resilience overview
        </h1>
        <p className="mt-1 text-sm text-mute">
          See what an incident would break, and the order to bring banking
          services back.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(([t, v, s, spark]) => (
          <Card
            key={t}
            className="transition hover:-translate-y-0.5 hover:border-brand/60"
          >
            <p className="text-xs text-mute">{t}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{v}</p>
            <div className="mt-1 flex items-end justify-between">
              <p className="text-xs text-cyan2">{s}</p>
              <svg viewBox="0 0 60 28" className="h-7 w-16">
                <polyline
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2"
                  points={spark
                    .split(',')
                    .map((y, i) => `${i * 10},${28 - Number(y)}`)
                    .join(' ')}
                />
              </svg>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Live attack propagation" className="lg:col-span-2">
          <LiveMap />
        </Card>
        <Card title="Highest risk components">
          <ul className="space-y-3">
            {top.map(n => (
              <li key={n.id} className="text-sm">
                <div className="mb-1 flex justify-between">
                  <span>{n.label}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-white">{n.risk}</span>
                    <Badge label={level(n.risk)} />
                  </span>
                </div>
                <div className="h-1.5 rounded bg-edge">
                  <div
                    className="h-1.5 rounded"
                    style={{
                      width: `${n.risk}%`,
                      background: COL[level(n.risk)],
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Risk distribution">
          <div className="flex items-center gap-6">
            <svg viewBox="0 0 100 100" className="h-32 w-32 -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#1b2a4a"
                strokeWidth="14"
              />
              {dist.map(([l, c]) => {
                const len = (c / nodes.length) * 251.3,
                  el = (
                    <circle
                      key={l}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={COL[l]}
                      strokeWidth="14"
                      strokeDasharray={`${len} 251.3`}
                      strokeDashoffset={-off}
                    />
                  );
                off += len;
                return el;
              })}
            </svg>
            <ul className="space-y-2 text-sm">
              {dist.map(([l, c]) => (
                <li key={l} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: COL[l] }}
                  />
                  {l}: {c}
                </li>
              ))}
            </ul>
          </div>
        </Card>
        <Card title="Activity feed">
          <ul className="space-y-3 text-sm">
            {feed.map(([c, t, w], i) => (
              <li key={t} className="flex items-start gap-3">
                <span
                  className={`relative mt-1.5 h-2.5 w-2.5 rounded-full ${c}`}
                >
                  {i === 0 && (
                    <span
                      className={`absolute inset-0 animate-ping rounded-full ${c}`}
                    />
                  )}
                </span>
                <div className="flex-1">{t}</div>
                <span className="text-mute">{w}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
