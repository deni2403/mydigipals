import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // cacheComponents & partialPrefetching (default create-next-app) sengaja TIDAK dipakai:
  // OpenNext belum mendukung Cache Components penuh di Cloudflare. Situs ini murni statis
  // (generateStaticParams + dynamicParams = false), jadi tidak membutuhkannya.
  // Gambar disajikan apa adanya dari /public (tanpa image optimizer),
  // jadi tidak butuh binding Cloudflare Images / storage eksternal.
  allowedDevOrigins: process.env.ALLOWED_DEV_ORIGINS
    ? process.env.ALLOWED_DEV_ORIGINS.split(",").map((s) => s.trim())
    : [],
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// MDX: frontmatter YAML di atas file diekspor sebagai `frontmatter`.
// Dengan Turbopack, plugin harus ditulis sebagai string (bukan fungsi).
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-gfm",
      "remark-frontmatter",
      ["remark-mdx-frontmatter", { name: "frontmatter" }],
    ],
  },
});

export default withMDX(nextConfig);
