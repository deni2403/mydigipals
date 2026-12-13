import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface ArticleLayoutProps {
  /** Teks kecil di atas judul (kategori / tanggal). */
  eyebrow: ReactNode;
  title: string;
  summary: string;
  cover: string;
  coverAlt: string;
  backHref: string;
  backLabel: string;
  /** Isi MDX. */
  children: ReactNode;
}

/** Layout halaman detail untuk Portfolio dan Blog (isi MDX dirender di dalam .prose). */
export function ArticleLayout({
  eyebrow,
  title,
  summary,
  cover,
  coverAlt,
  backHref,
  backLabel,
  children,
}: ArticleLayoutProps) {
  return (
    <article className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Link
          href={backHref}
          className="text-sm font-medium text-neon-cyan hover:text-neon"
        >
          &larr; {backLabel}
        </Link>

        <header className="mt-6">
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-lg text-muted">{summary}</p>
        </header>

        <div className="relative mt-8 aspect-1200/630 overflow-hidden rounded-2xl border border-line bg-surface">
          <Image
            src={cover}
            alt={coverAlt}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>

        {/* prose-invert: warna tipografi MDX untuk latar gelap. */}
        <div className="prose prose-lg prose-invert mt-10 max-w-none prose-headings:tracking-tight prose-headings:text-ink prose-p:text-muted prose-li:text-muted prose-strong:text-ink prose-a:text-neon prose-a:no-underline hover:prose-a:underline marker:text-neon-cyan">
          {children}
        </div>
      </Container>
    </article>
  );
}
