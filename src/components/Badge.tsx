const map: Record<string, string> = {
  Low: 'bg-emerald-500/15 text-emerald-300', Medium: 'bg-yellow-500/15 text-yellow-300',
  High: 'bg-orange-500/15 text-orange-300', Critical: 'bg-red-500/15 text-red-300',
  Root: 'bg-red-500/15 text-red-300', Impacted: 'bg-amber-500/15 text-amber-300', Healthy: 'bg-emerald-500/15 text-emerald-300',
};
export default function Badge({ label }: { label: string }) {
  return <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${map[label] ?? 'bg-slate-500/15 text-slate-300'}`}>{label}</span>;
}
