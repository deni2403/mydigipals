import Image from "next/image";
import Link from "next/link";
import type { ContentEntry } from "@/lib/content";

interface PortfolioCardProps extends ContentEntry<"portfolio"> {
  /** Level judul kartu: "h3" di dalam section berjudul, "h2" langsung di bawah h1. */
  heading?: "h2" | "h3";
}

export function PortfolioCard({
  slug,
  frontmatter,
  heading: Heading = "h3",
}: PortfolioCardProps) {
  return (
    <Link
      href={`/portfolio/${slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-neon/60 hover:shadow-glow-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
    >
      {/* Di HP gambar dibuat lebih pendek supaya kartu tidak terlalu tinggi. */}
      <div className="relative aspect-5/2 bg-void sm:aspect-1200/630">
        <Image
          src={frontmatter.cover}
          alt={frontmatter.coverAlt}
          fill
          sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-neon-cyan">{frontmatter.category}</p>
        <Heading className="mt-1 text-md lg:text-base font-semibold text-balance text-ink transition-colors group-hover:text-neon">
          {frontmatter.title}
        </Heading>
        <p className="mt-1.5 text-sm text-pretty text-muted">{frontmatter.summary}</p>
      </div>
    </Link>
  );
}
