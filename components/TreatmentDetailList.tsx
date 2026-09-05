import { modalities } from "@/lib/treatments";

export default function TreatmentDetailList() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {modalities.map((m) => (
        <div
          key={m.slug}
          className="cursor-tilt cursor-spotlight rounded-[var(--r-card)] border border-[var(--line)] bg-white p-6"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-[var(--pine-800)]">{m.name}</h3>
            <span className="shrink-0 rounded-[var(--r-pill)] bg-[var(--bone)] px-3 py-1 text-xs font-semibold text-[var(--clay-600)]">
              {m.duration}
            </span>
          </div>
          <p className="mt-2 text-sm text-[var(--muted)]">{m.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {m.bestFor.map((c) => (
              <span key={c} className="rounded-[var(--r-pill)] border border-[var(--line-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--pine-800)]">
                {c}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
