'use client';
import { nodes, edges, byId } from '@/lib/data';

type Props = { depth?: Record<string, number>; step?: number; selected?: string; onSelect?: (id: string) => void; cut?: string; tint?: Record<string, string> };
const WAVE = ['#ef4444', '#f97316', '#f59e0b', '#eab308'];

export default function TwinGraph({ depth, step = -1, selected, onSelect, cut, tint }: Props) {
  const hit = (id: string) => !!depth && depth[id] !== undefined && depth[id] <= step;
  return (
    <svg viewBox="0 0 900 500" className="w-full" role="img" aria-label="Banking infrastructure dependency map">
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {edges.map(([a, b]) => {
        const A = byId(a), B = byId(b);
        const open = !!cut && (a === cut || b === cut);
        const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
        if (open)
          return (
            <g key={a + b}>
              <line x1={A.x} y1={A.y} x2={A.x + (B.x - A.x) * 0.38} y2={A.y + (B.y - A.y) * 0.38} stroke="#475b8a" strokeWidth={1.4} />
              <line x1={B.x} y1={B.y} x2={B.x + (A.x - B.x) * 0.38} y2={B.y + (A.y - B.y) * 0.38} stroke="#475b8a" strokeWidth={1.4} />
              <circle cx={mx} cy={my} r={9} fill="#7f1d1d" stroke="#ef4444" strokeWidth={2} />
              <line x1={mx - 4} y1={my - 4} x2={mx + 4} y2={my + 4} stroke="#fff" strokeWidth={2} />
            </g>
          );
        const both = hit(a) && hit(b);
        const atk = both && Math.abs(depth![a] - depth![b]) === 1;
        const [F, T] = depth && depth[a] < depth[b] ? [A, B] : [B, A];
        return (
          <g key={a + b}>
            <line x1={F.x} y1={F.y} x2={T.x} y2={T.y} className={atk ? 'flow-atk' : 'flow-idle'}
              stroke={atk ? '#ef4444' : both ? '#7f1d1d' : '#2c4272'} strokeWidth={atk ? 3 : 1.4} filter={atk ? 'url(#glow)' : undefined} />
            {atk && [0, 0.55].map((d) => (
              <circle key={d} r={4.5} fill="#fecaca" filter="url(#glow)">
                <animateMotion dur="1.1s" begin={`${d}s`} repeatCount="indefinite" path={`M${F.x} ${F.y} L${T.x} ${T.y}`} />
              </circle>
            ))}
          </g>
        );
      })}
      {nodes.map((n) => {
        const h = hit(n.id);
        const c = h ? WAVE[Math.min(depth![n.id], 3)] : tint?.[n.id] ?? '#3b82f6';
        return (
          <g key={n.id} onClick={() => onSelect?.(n.id)} className={onSelect ? 'cursor-pointer' : ''}>
            {h && depth![n.id] === 0 && (
              <rect x={n.x - 72} y={n.y - 19} width={144} height={38} rx={8} fill="none" stroke={c} strokeWidth={2}>
                <animate attributeName="x" values={`${n.x - 72};${n.x - 90}`} dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="y" values={`${n.y - 19};${n.y - 31}`} dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="width" values="144;180" dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="height" values="38;62" dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.9;0" dur="1.2s" repeatCount="indefinite" />
              </rect>
            )}
            <rect x={n.x - 72} y={n.y - 19} width={144} height={38} rx={8} fill={h ? '#2a0f1e' : '#0b1630'}
              stroke={c} strokeWidth={selected === n.id ? 3 : 1.6} filter={h ? 'url(#glow)' : undefined} />
            <circle cx={n.x - 58} cy={n.y} r={4} fill={c} />
            <text x={n.x + 4} y={n.y + 4} textAnchor="middle" fontSize={12} fill="#e2e8f0">{n.label}</text>
          </g>
        );
      })}
    </svg>
  );
}