import Card from '@/components/Card';
import Badge from '@/components/Badge';
import { nodes, level } from '@/lib/data';

const factors = ['Asset criticality', 'Network exposure', 'Vulnerability status', 'Security controls', 'Dependency level', 'Backup readiness', 'Incident history'];

export default function Risk() {
  const rows = [...nodes].sort((a, b) => b.risk - a.risk);
  return (
    <>
      <div><h1 className="text-2xl font-semibold text-white">Risk intelligence</h1><p className="mt-1 text-sm text-mute">Risk scores come from synthetic data. They estimate exposure and do not predict attacks.</p></div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Component risk scores" className="lg:col-span-2">
          <table className="w-full text-left text-sm">
            <thead className="text-mute"><tr><th className="pb-2">Component</th><th>Score</th><th>Level</th><th>Main reason</th></tr></thead>
            <tbody className="divide-y divide-edge">
              {rows.map((n) => (
                <tr key={n.id}><td className="py-2.5 text-white">{n.label}</td><td>{n.risk}</td><td><Badge label={level(n.risk)} /></td>
                  <td className="text-mute">{n.risk >= 80 ? 'Critical dependency, weak isolation' : n.risk >= 60 ? 'High exposure, many dependents' : 'Moderate exposure'}</td></tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card title="Scoring factors">
          <ul className="space-y-2 text-sm">{factors.map((f) => <li key={f} className="flex justify-between"><span>{f}</span><span className="text-mute">rule-based</span></li>)}</ul>
          <p className="mt-4 text-xs text-mute">A machine learning model can replace the rules later and be compared against this baseline.</p>
        </Card>
        <Card title="Recommended preventive actions" className="lg:col-span-3">
          <ul className="list-disc space-y-1.5 pl-5 text-sm">
            <li>Segment the Transaction Database from general network access.</li>
            <li>Keep an immutable backup copy and test restores monthly.</li>
            <li>Add rate limiting and bot filtering in front of the API Gateway.</li>
            <li>Require multi-factor authentication for privileged accounts.</li>
          </ul>
        </Card>
      </div>
    </>
  );
}
