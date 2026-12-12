import Link from "next/link";
import { site } from "@/lib/site";

/** Logo sementara: dua lingkaran yang saling bertumpuk ("pals") + wordmark. */
export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink"
      aria-label={`${site.name} - home`}
    >
      <svg width="32" height="24" viewBox="0 0 32 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="var(--color-brand-600)" />
        <circle
          cx="21"
          cy="12"
          r="10"
          fill="var(--color-accent-400)"
          fillOpacity="0.9"
        />
      </svg>
      {site.name}
    </Link>
  );
}
