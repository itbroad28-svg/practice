export function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="flex h-52 items-end gap-3 sm:gap-4">
      {data.map((d) => (
        <div key={d.label} className="group flex flex-1 flex-col items-center gap-2">
          <div className="relative flex w-full flex-1 items-end justify-center">
            <span className="pointer-events-none absolute -top-6 rounded-md bg-base-700 px-1.5 py-0.5 text-[11px] font-medium text-base-100 opacity-0 transition group-hover:opacity-100">
              {d.value}
            </span>
            <div
              className="w-full max-w-[34px] rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-400 transition-all duration-300 group-hover:from-brand-500 group-hover:to-accent-pink"
              style={{ height: `${(d.value / max) * 100}%`, minHeight: 6 }}
            />
          </div>
          <span className="text-xs font-medium text-base-400">{d.label}</span>
        </div>
      ))}
    </div>
  )
}
