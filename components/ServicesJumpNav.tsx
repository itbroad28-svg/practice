"use client";

import { useEffect, useState } from "react";
import { services } from "@/lib/services";

export default function ServicesJumpNav() {
  const [active, setActive] = useState(services[0].slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    services.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Jump to condition"
      className="sticky top-20 z-30 border-b border-[var(--color-line)] bg-white/95 backdrop-blur"
    >
      <div className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
        {services.map((s) => (
          <a
            key={s.slug}
            href={`#${s.slug}`}
            className={`shrink-0 rounded-[var(--radius-pill)] px-4 py-2 text-xs font-semibold transition-colors ${
              active === s.slug
                ? "bg-[var(--color-green-500)] text-white"
                : "bg-[var(--color-paper)] text-[var(--color-ink-600)] hover:bg-[var(--color-line)]"
            }`}
          >
            {s.name}
          </a>
        ))}
      </div>
    </nav>
  );
}
