export default function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section
      className="relative overflow-hidden bg-[var(--pine-900)] pb-20 pt-40 text-center text-white"
      style={{ perspective: "var(--perspective-ultra)" }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span
          className="parallax-bg absolute -left-20 top-10 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--clay-500), transparent 70%)" }}
        />
        <span
          className="parallax-mid absolute -right-16 bottom-0 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--pine-500), transparent 70%)" }}
        />
        <span
          className="parallax-fg absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          style={{ transform: "translate(-50%, -50%)" }}
        />
      </div>

      <div className="container-page relative">
        <p
          className="rise-in text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-300)]"
          style={{ transform: "translateZ(var(--depth-1))" }}
        >
          {eyebrow}
        </p>
        <h1
          className="rise-in mx-auto mt-3 max-w-3xl font-display text-[var(--fs-h1)] font-bold leading-tight"
          style={{ "--d": "80ms", transform: "translateZ(var(--depth-2))" } as React.CSSProperties}
        >
          {title}
        </h1>
        {lede && (
          <p
            className="rise-in mx-auto mt-4 max-w-xl text-[var(--fs-body-lg)] text-white/75"
            style={{ "--d": "160ms" } as React.CSSProperties}
          >
            {lede}
          </p>
        )}
      </div>
    </section>
  );
}
