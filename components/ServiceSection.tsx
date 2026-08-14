import type { Service } from "@/lib/services";
import PainPointIllustration from "./PainPointIllustration";
import Button from "./Button";

export default function ServiceSection({
  service,
  reverse,
  tint,
}: {
  service: Service;
  reverse: boolean;
  tint: boolean;
}) {
  return (
    <section
      id={service.slug}
      className={`scroll-mt-32 section-pad ${tint ? "bg-[var(--color-paper)]" : "bg-white"}`}
    >
      <div
        className={`container-page grid items-center gap-10 md:grid-cols-2 ${
          reverse ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        <PainPointIllustration
          region={service.region}
          label={service.imageQuery}
          className="aspect-[4/3] rounded-[var(--radius-lg)] shadow-[var(--shadow-card)]"
        />

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-green-600)]">
            {service.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--color-navy-700)]">
            {service.name}
          </h2>
          <p className="mt-4 text-[var(--fs-body)] leading-[var(--lh-relaxed)] text-[var(--color-ink-600)]">
            {service.description}
          </p>

          <ul className="mt-5 space-y-2">
            {service.whatToExpect.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[var(--color-ink-900)]">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-green-500)]" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Button href={`/contact?service=${service.slug}`} variant="link">
              Book for this condition &rarr;
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
