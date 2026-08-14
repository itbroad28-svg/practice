import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline-navy" | "link";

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
    "bg-[var(--color-green-500)] text-white hover:bg-[var(--color-green-600)] shadow-[var(--shadow-button)]",
  secondary: "bg-transparent border-[1.5px] border-current text-current",
  "outline-navy":
    "bg-transparent border-[1.5px] border-[var(--color-navy-700)] text-[var(--color-navy-700)]",
  link: "bg-transparent text-[var(--color-green-600)] underline-offset-4 hover:underline p-0",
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
      ? "inline-flex items-center gap-1 font-semibold text-[var(--fs-body)] transition-colors duration-[var(--dur-fast)]"
      : "inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-[22px] py-[12px] md:px-[28px] md:py-[14px] text-[var(--fs-body)] font-semibold transition-all duration-[var(--dur-fast)] ease-[var(--ease-standard)] hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none";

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
