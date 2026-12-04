export default function Card({ title, right, children, className = '' }: { title?: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-edge bg-panel/80 p-5 ${className}`}>
      {title && (
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
          {right}
        </header>
      )}
      {children}
    </section>
  );
}
