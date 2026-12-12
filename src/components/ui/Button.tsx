import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "accent";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

const variants: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary:
    "border border-brand-200 bg-white text-brand-700 hover:bg-brand-50",
  accent: "bg-accent-400 text-brand-900 hover:bg-accent-300",
};

/** Link bergaya tombol. Path internal ("/...") memakai next/link, selainnya <a>. */
export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
