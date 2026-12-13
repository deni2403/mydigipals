import Link from "next/link";
import type { ReactNode } from "react";

type Variant =
  | "primary"
  | "secondary"
  | "accent"
  | "sun"
  | "outlineLight"
  | "navy"
  | "outlineNavy";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

// Warna outline fokus ada di tiap varian, supaya tetap terlihat di latar gelap.
const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 focus-visible:outline-brand-600",
  secondary:
    "border border-brand-200 bg-white text-brand-700 hover:bg-brand-50 focus-visible:outline-brand-600",
  accent:
    "bg-accent-400 text-brand-900 hover:bg-accent-300 focus-visible:outline-brand-600",
  // Untuk latar navy
  sun: "bg-sun text-navy hover:bg-sun/90 focus-visible:outline-sun",
  outlineLight:
    "border border-ivory/30 text-ivory hover:bg-ivory/10 focus-visible:outline-sun",
  // Untuk latar terang, pasangan warna logo
  navy: "bg-navy text-ivory hover:bg-navy/90 focus-visible:outline-navy",
  outlineNavy:
    "border border-navy/20 bg-white text-navy hover:border-navy/40 hover:bg-navy/5 focus-visible:outline-navy",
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
