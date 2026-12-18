import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import type { MDXComponents } from "mdx/types";

/**
 * Helper untuk konten MDX (Portfolio & Blog).
 *
 * - Daftar file dibaca dari `src/content/<kind>/*.mdx` SAAT BUILD.
 *   Semua halaman di-prerender, jadi Cloudflare Workers tidak perlu
 *   akses filesystem saat runtime.
 * - Frontmatter YAML di atas file MDX diekspor oleh `remark-mdx-frontmatter`
 *   sebagai `frontmatter` (lihat next.config.ts).
 */

export type ContentKind = "portfolio" | "blog";

interface BaseFrontmatter {
  title: string;
  /** Format ISO, ditulis dengan tanda kutip: "2026-11-02". */
  date: string;
  summary: string;
  /** Path gambar dari /public, mis. "/images/blog/slug/cover.svg". */
  cover: string;
  coverAlt: string;
  tags?: string[];
}

export interface PortfolioFrontmatter extends BaseFrontmatter {
  category: string;
  client?: string;
}

export interface BlogFrontmatter extends BaseFrontmatter {
  author?: string;
}

export interface FrontmatterByKind {
  portfolio: PortfolioFrontmatter;
  blog: BlogFrontmatter;
}

export interface ContentEntry<K extends ContentKind> {
  slug: string;
  frontmatter: FrontmatterByKind[K];
}

export interface ContentDoc<K extends ContentKind> extends ContentEntry<K> {
  Content: ComponentType<{ components?: MDXComponents }>;
}

const REQUIRED_FIELDS: Record<ContentKind, string[]> = {
  portfolio: ["title", "date", "summary", "cover", "coverAlt", "category"],
  blog: ["title", "date", "summary", "cover", "coverAlt"],
};

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

/** Semua slug (nama file tanpa .mdx) untuk satu jenis konten. */
export function getContentSlugs(kind: ContentKind): string[] {
  const dir = path.join(CONTENT_ROOT, kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .sort();
}

function assertFrontmatter(
  kind: ContentKind,
  slug: string,
  value: unknown,
): asserts value is Record<string, unknown> {
  if (typeof value !== "object" || value === null) {
    throw new Error(
      `[content] ${kind}/${slug}.mdx tidak punya frontmatter. Tambahkan blok --- di baris paling atas file.`,
    );
  }
  const record = value as Record<string, unknown>;
  const missing = REQUIRED_FIELDS[kind].filter(
    (field) => typeof record[field] !== "string" || record[field] === "",
  );
  if (missing.length > 0) {
    throw new Error(
      `[content] ${kind}/${slug}.mdx kekurangan field frontmatter: ${missing.join(", ")}. ` +
        `Pastikan juga date ditulis dengan tanda kutip, mis. date: "2026-11-02".`,
    );
  }
}

async function loadModule<K extends ContentKind>(
  kind: K,
  slug: string,
): Promise<ContentDoc<K>> {
  const mod = (await import(`@/content/${kind}/${slug}.mdx`)) as {
    default: ContentDoc<K>["Content"];
    frontmatter?: unknown;
  };
  assertFrontmatter(kind, slug, mod.frontmatter);
  return {
    slug,
    frontmatter: mod.frontmatter as unknown as FrontmatterByKind[K],
    Content: mod.default,
  };
}

/** Satu entri berdasarkan slug, atau null bila tidak ada (untuk notFound()). */
export async function getContent<K extends ContentKind>(
  kind: K,
  slug: string,
): Promise<ContentDoc<K> | null> {
  // Hanya slug yang benar-benar ada di folder yang boleh di-import.
  if (!getContentSlugs(kind).includes(slug)) return null;
  return loadModule(kind, slug);
}

/** Semua entri (tanpa isi), urut dari yang terbaru. */
export async function getAllContent<K extends ContentKind>(
  kind: K,
): Promise<ContentEntry<K>[]> {
  const docs = await Promise.all(
    getContentSlugs(kind).map(async (slug) => {
      const { Content: _content, ...entry } = await loadModule(kind, slug);
      void _content;
      return entry as ContentEntry<K>;
    }),
  );
  return docs.sort((a, b) =>
    b.frontmatter.date.localeCompare(a.frontmatter.date),
  );
}

/** "2026-11-02" -> "November 2, 2026" (UTC agar hasil sama di server mana pun). */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
