import Image from "next/image";
import Link from "next/link";
import { formatDate, type ContentEntry } from "@/lib/content";

export function PostCard({ slug, frontmatter }: ContentEntry<"blog">) {
  return (
    <Link
      href={`/blog/${slug}`}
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
        <time dateTime={frontmatter.date} className="block text-xs text-muted">
          {formatDate(frontmatter.date)}
        </time>
        <h2 className="mt-1 text-md font-semibold text-balance text-ink transition-colors group-hover:text-neon lg:text-base">
          {frontmatter.title}
        </h2>
        <p className="mt-1.5 text-sm text-pretty text-muted">{frontmatter.summary}</p>
      </div>
    </Link>
  );
}
