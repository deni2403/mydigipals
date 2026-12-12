import type { Metadata } from "next";
import { site } from "@/lib/site";

interface PageMetadataInput {
  /** Judul halaman tanpa nama situs; template root layout menambahkan " | mydigipals". */
  title: string;
  description: string;
  /** Path halaman, mis. "/services". */
  path: string;
  /** Path gambar (dari /public) untuk preview sosial media. */
  image?: string;
  type?: "website" | "article";
}

/**
 * Metadata per halaman (title, description, canonical, Open Graph).
 * Open Graph di-set eksplisit karena Next.js tidak menurunkannya dari title.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}
