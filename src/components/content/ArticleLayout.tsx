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

/**
 * Layout halaman detail untuk Portfolio dan Blog (isi MDX dirender di dalam .prose).
 * Kepala artikel memakai latar yang sama dengan PageHeader, dengan kolom baca max-w-2xl.
 */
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
    <article>
      <header className="relative overflow-hidden border-b border-line bg-neon-hero py-8 lg:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-neon-grid"
        />
        <div aria-hidden="true" className="neon-divider absolute inset-x-0 top-0" />
        {/* "!" karena Container sudah punya max-w-5xl. */}
        <Container className="relative max-w-2xl!">
          <Link
            href={backHref}
            className="text-sm font-semibold text-neon-cyan transition-colors hover:text-neon"
          >
            &larr; {backLabel}
          </Link>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-balance text-ink sm:text-3xl lg:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-md lg:text-base text-pretty text-muted">
            {summary}
          </p>
          <p className="mt-4 text-sm text-muted">{eyebrow}</p>
        </Container>
      </header>

      <Container className="max-w-2xl! pt-6 sm:pt-8 lg:pt-10">
        <div className="relative aspect-1200/630 overflow-hidden rounded-2xl border border-line bg-surface">
          <Image
            src={cover}
            alt={coverAlt}
            fill
            preload
            sizes="(min-width: 672px) 672px, 100vw"
            className="object-cover"
          />
        </div>

        {/* prose-invert: warna tipografi MDX untuk latar gelap. */}
        <div className="prose prose-invert mt-6 max-w-none max-lg:text-[0.9375rem]! lg:mt-8 prose-headings:tracking-tight prose-headings:text-ink max-lg:prose-h2:text-xl prose-p:text-muted prose-a:text-neon prose-a:no-underline hover:prose-a:underline prose-strong:text-ink prose-li:text-muted marker:text-neon-cyan prose-th:text-ink prose-td:text-muted">
          {children}
        </div>
      </Container>
    </article>
  );
}
