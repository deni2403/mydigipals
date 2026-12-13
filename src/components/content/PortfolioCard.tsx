import Image from "next/image";
import Link from "next/link";
import type { ContentEntry } from "@/lib/content";

export function PortfolioCard({ slug, frontmatter }: ContentEntry<"portfolio">) {
  return (
    <Link
      href={`/portfolio/${slug}`}
      className="group block overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-neon/60 hover:shadow-glow-neon"
    >
      <div className="relative aspect-1200/630 bg-void">
        <Image
          src={frontmatter.cover}
          alt={frontmatter.coverAlt}
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-neon-cyan">
          {frontmatter.category}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-ink group-hover:text-neon">
          {frontmatter.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{frontmatter.summary}</p>
      </div>
    </Link>
  );
}
