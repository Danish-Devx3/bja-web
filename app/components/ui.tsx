import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "accent";

const variants: Record<Variant, string> = {
  solid:
    "btn-pill bg-primary text-paper-soft hover:bg-primary-dim hover:-translate-y-0.5",
  outline:
    "btn-pill border border-line-strong bg-paper-soft/60 text-ink hover:border-primary hover:text-primary hover:-translate-y-0.5",
  accent:
    "btn-pill bg-accent text-paper-soft hover:brightness-95 hover:-translate-y-0.5",
};

export function PillButton({
  href,
  children,
  variant = "solid",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const rel = external ? "noreferrer noopener" : undefined;
  const target = external ? "_blank" : undefined;
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={`${variants[variant]} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${className}`}
    >
      {children}
    </a>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`eyebrow inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden className="inline-block h-px w-6 bg-line-strong" />
      {children}
    </span>
  );
}
