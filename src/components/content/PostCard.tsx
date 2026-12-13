import Image from "next/image";
import Link from "next/link";
import { formatDate, type ContentEntry } from "@/lib/content";

export function PostCard({ slug, frontmatter }: ContentEntry<"blog">) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-neon/60 hover:shadow-glow-neon"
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
      <div className="flex flex-1 flex-col p-5">
        <time
          dateTime={frontmatter.date}
          className="text-xs font-medium text-neon-cyan"
        >
          {formatDate(frontmatter.date)}
        </time>
        <h3 className="mt-1 text-lg font-semibold text-ink group-hover:text-neon">
          {frontmatter.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{frontmatter.summary}</p>
      </div>
    </Link>
  );
}
