import { bodyGroups, getConditionsByGroup } from "@/lib/conditions";

export default function ConditionsByRegion() {
  return (
    <div className="space-y-14">
      {bodyGroups.map((group) => (
        <div key={group}>
          <div className="relative inline-block">
            <span
              className="glass-panel absolute -top-4 left-0 rounded-[var(--r-pill)] px-3 py-1 text-[11px] font-semibold text-[var(--pine-800)]"
              style={{ transform: "translateZ(var(--depth-2)) translateY(-100%)" }}
            >
              {getConditionsByGroup(group).length} conditions
            </span>
            <h3 className="font-display text-2xl font-bold text-[var(--pine-800)]">{group}</h3>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {getConditionsByGroup(group).map((c) => (
              <div
                key={c.slug}
                className="cursor-tilt cursor-spotlight rounded-[var(--r-card)] border border-[var(--line)] bg-white p-5"
                style={{ transformStyle: "preserve-3d" }}
              >
                <h4 className="font-display font-bold text-[var(--pine-800)]" style={{ transform: "translateZ(var(--depth-1))" }}>
                  {c.name}
                </h4>
                <p className="mt-2 text-sm text-[var(--muted)]">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
