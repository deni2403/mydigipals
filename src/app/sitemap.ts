import type { MetadataRoute } from "next";
import { getAllContent } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([
    site.features.portfolio ? getAllContent("portfolio") : [],
    getAllContent("blog"),
  ]);

  const pages = site.nav.map((item) => ({ url: `${site.url}${item.href}` }));
  const toEntry = (base: string) => (entry: { slug: string; frontmatter: { date: string } }) => ({
    url: `${site.url}${base}/${entry.slug}`,
    lastModified: entry.frontmatter.date,
  });

  return [
    ...pages,
    ...projects.map(toEntry("/portfolio")),
    ...posts.map(toEntry("/blog")),
  ];
}
