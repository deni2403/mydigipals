import Image from "next/image";
import Link from "next/link";
import type { ContentEntry } from "@/lib/content";

const tones = {
  brand: {
    border: "border-line",
    cover: "bg-brand-50",
    category: "text-brand-600",
    titleHover: "group-hover:text-brand-700",
  },
  navy: {
    border: "border-navy/10",
    cover: "bg-navy/5",
    category: "text-navy/70",
    titleHover: "group-hover:underline group-hover:decoration-sun group-hover:decoration-2 group-hover:underline-offset-4",
  },
};

interface PortfolioCardProps extends ContentEntry<"portfolio"> {
  /** "brand" (ungu, default) atau "navy" (warna logo). */
  tone?: keyof typeof tones;
}

export function PortfolioCard({
  slug,
  frontmatter,
  tone = "brand",
}: PortfolioCardProps) {
  const t = tones[tone];
  return (
    <Link
      href={`/portfolio/${slug}`}
      className={`group block overflow-hidden rounded-2xl border ${t.border} bg-white shadow-sm transition-shadow hover:shadow-lg`}
    >
      <div className={`relative aspect-[1200/630] ${t.cover}`}>
        <Image
          src={frontmatter.cover}
          alt={frontmatter.coverAlt}
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <p
          className={`text-xs font-semibold uppercase tracking-wider ${t.category}`}
        >
          {frontmatter.category}
        </p>
        <h3 className={`mt-1 text-lg font-semibold text-ink ${t.titleHover}`}>
          {frontmatter.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{frontmatter.summary}</p>
      </div>
    </Link>
  );
}
