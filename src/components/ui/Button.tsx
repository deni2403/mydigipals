import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

const base =
  "inline-flex items-center justify-center rounded-full px-4 py-2 text-[0.8125rem] font-semibold sm:px-5 sm:py-2.5 sm:text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  // Tombol utama: neon dengan teks void dan cahaya lembut.
  primary:
    "bg-neon text-void shadow-glow-neon hover:bg-neon/90 focus-visible:outline-neon",
  // Tombol kedua: outline cyan, menyala saat hover.
  secondary:
    "border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-glow-cyan focus-visible:outline-neon-cyan",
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
  // Link eksternal (http...) dibuka di tab baru. "#anchor" dan "mailto:" tidak.
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
