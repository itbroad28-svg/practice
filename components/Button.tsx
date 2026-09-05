import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "glass" | "link";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
};

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--pine-600)] text-white hover:bg-[var(--pine-700)] shadow-[var(--shadow-button)]",
  secondary: "bg-transparent border-[1.5px] border-current text-current",
  outline: "bg-transparent border-[1.5px] border-[var(--pine-700)] text-[var(--pine-700)]",
  glass: "glass-panel text-white",
  link: "bg-transparent text-[var(--clay-600)] underline-offset-4 hover:underline p-0",
};

export default function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled,
  ariaLabel,
}: Props) {
  const base =
    variant === "link"
      ? "inline-flex items-center gap-1 font-semibold text-[var(--fs-body)] transition-colors duration-[var(--t-fast)]"
      : "magnetic inline-flex items-center justify-center gap-2 rounded-[var(--r-pill)] px-[22px] py-[12px] md:px-[28px] md:py-[14px] text-[var(--fs-body)] font-semibold transition-all duration-[var(--t-fast)] ease-[var(--ease-out)] hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none";

  const cls = `${base} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
