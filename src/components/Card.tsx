export default function Card({
  title,
  right,
  children,
  className = '',
}: {
  title?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`overflow-x-auto rounded-xl border border-edge bg-panel/80 p-4 transition-colors sm:p-5 ${className}`}
    >
      {title && (
        <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
          {right}
        </header>
      )}
      {children}
    </section>
  );
}
