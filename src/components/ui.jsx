export function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`px-5 py-14 sm:px-8 lg:px-20 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  )
}

export function Heading({ en, hi }) {
  return (
    <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
      {en} <span className="block font-medium text-brand sm:inline">/ {hi}</span>
    </h2>
  )
}

export function Notice({ tone = 'info', children }) {
  const tones = {
    info: 'bg-mist text-muted',
    success: 'bg-green-100 text-green-900',
    warn: 'bg-amber-100 text-amber-900',
    error: 'bg-red-100 text-red-900',
  }
  return <p role="status" className={`rounded-xl px-4 py-3 text-sm font-medium ${tones[tone]}`}>{children}</p>
}

export function Bar({ label, count, total }) {
  const percent = total ? Math.round((count / total) * 100) : 0
  return (
    <div>
      <div className="flex justify-between gap-3 text-sm">
        <span>{label}</span>
        <span className="shrink-0 font-semibold tabular-nums">
          {percent}% <span className="font-normal text-muted">({count.toLocaleString('en-IN')})</span>
        </span>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-brand transition-[width] duration-700" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export const formatDate = (ts) =>
  ts?.toDate ? ts.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
