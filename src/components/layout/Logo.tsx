import Link from "next/link";
import { site } from "@/lib/site";

/** Logo sementara: dua lingkaran yang saling bertumpuk ("pals") + wordmark. */
export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-lg font-bold tracking-tight text-ivory"
      aria-label={`${site.name} - home`}
    >
      <span>
        mydigi<span className="text-sun">pals</span>
      </span>
    </Link>
  );
}
