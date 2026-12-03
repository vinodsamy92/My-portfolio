export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <div className="placeholder" role="note">
      <p>
        <span className="stamp">Placeholder</span>
      </p>
      <div className="text-sm leading-relaxed text-ink">{children}</div>
    </div>
  )
}

export function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line bg-paper px-4 py-3">
      <p className="font-display text-2xl tracking-tight text-ink">{value}</p>
      <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{label}</p>
      <p className="mt-2 text-xs text-muted">Not a measured result. Waiting on the owner.</p>
    </div>
  )
}

export const mdxComponents = {
  Placeholder,
  Metric,
}
