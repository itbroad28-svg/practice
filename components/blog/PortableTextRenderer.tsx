import { PortableText, type PortableTextComponents } from "@portabletext/react";
import PlaceholderImage from "@/components/PlaceholderImage";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-10 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 text-[var(--fs-h3)] font-bold text-[var(--pine-800)]">{children}</h3>
    ),
    normal: ({ children }) => (
      <p className="mt-4 text-[var(--fs-body)] leading-[var(--lh-relaxed)] text-[var(--ink)]">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mt-6 border-l-4 border-[var(--clay-500)] pl-4 italic text-[var(--muted)]">
        {children}
      </blockquote>
    ),
  },
  types: {
    image: () => (
      <div className="mt-6 overflow-hidden rounded-[var(--r-panel)]">
        <PlaceholderImage label="Inline blog image" tone="mixed" ratio="16/9" />
      </div>
    ),
  },
};

export default function PortableTextRenderer({ value }: { value: unknown[] }) {
  return <PortableText value={value as never} components={components} />;
}
