'use client';
import { scenarios } from '@/lib/data';
export default function ScenarioPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <div className="no-print flex flex-wrap gap-2">
      {scenarios.map((s) => (
        <button key={s.id} onClick={() => onChange(s.id)}
          className={`rounded-lg border px-3 py-1.5 text-sm transition ${value === s.id ? 'border-brand bg-brand/20 text-white' : 'border-edge text-mute hover:text-white'}`}>
          {s.name}
        </button>
      ))}
    </div>
  );
}
