'use client';
import { useState } from 'react';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import TwinGraph from '@/components/TwinGraph';
import ScenarioPicker from '@/components/ScenarioPicker';
import { scenarios, nodes, byId } from '@/lib/data';
import { depths } from '@/lib/propagation';

export default function Impact() {
  const [id, setId] = useState('ransomware');
  const s = scenarios.find(x => x.id === id)!;
  const d = depths(s.root);
  const size = Object.keys(d).length;
  const svcs = nodes.filter(n => n.svc);
  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold text-white">Impact analysis</h1>
        <p className="mt-1 text-sm text-mute">
          How far the damage spreads through dependencies, and what customers
          lose.
        </p>
      </div>
      <ScenarioPicker value={id} onChange={setId} />
      <Card title="Damage map">
        <TwinGraph depth={d} step={99} />
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Banking service availability">
          <div className="space-y-4">
            {svcs.map(n => {
              const down = n.id in d;
              return (
                <div key={n.id} className="text-sm">
                  <div className="mb-1 flex justify-between">
                    <span>{n.label}</span>
                    <span
                      className={down ? 'text-red-300' : 'text-emerald-300'}
                    >
                      {down ? 'Unavailable' : 'Available'}
                    </span>
                  </div>
                  <div className="h-2 rounded bg-edge">
                    <div
                      className={`h-2 rounded transition-all duration-700 ${down ? 'bg-red-500' : 'bg-emerald-500'}`}
                      style={{ width: down ? '8%' : '100%' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <Card title="Business impact">
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-mute">Estimated loss</dt>
              <dd className="text-xl text-white">BDT {s.loss}M / hr</dd>
            </div>
            <div>
              <dt className="text-mute">Customers affected</dt>
              <dd className="text-xl text-white">
                {(size * 41).toLocaleString()}k
              </dd>
            </div>
            <div>
              <dt className="text-mute">Root cause</dt>
              <dd className="text-white">{byId(s.root).label}</dd>
            </div>
            <div>
              <dt className="text-mute">Severity</dt>
              <dd>
                <Badge
                  label={size > 7 ? 'Critical' : size > 4 ? 'High' : 'Medium'}
                />
              </dd>
            </div>
          </dl>
        </Card>
        <Card title="Component status" className="lg:col-span-2">
          <table className="w-full text-left text-sm">
            <thead className="text-mute">
              <tr>
                <th className="pb-2">Component</th>
                <th>Status</th>
                <th>Attack wave</th>
                <th>Recovery target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {nodes.map(n => (
                <tr key={n.id}>
                  <td className="py-2.5 text-white">{n.label}</td>
                  <td>
                    <Badge
                      label={
                        n.id === s.root
                          ? 'Root'
                          : n.id in d
                            ? 'Impacted'
                            : 'Healthy'
                      }
                    />
                  </td>
                  <td className="text-mute">
                    {n.id in d ? `Wave ${d[n.id]}` : '-'}
                  </td>
                  <td className="text-mute">{n.rto} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </>
  );
}
