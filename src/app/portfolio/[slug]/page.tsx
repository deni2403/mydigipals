import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Container } from "@/components/ui/Container";
import { formatDate, getContent, getContentSlugs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// Semua slug di-generate saat build; slug lain langsung 404 (tanpa render saat runtime).
export const dynamicParams = false;

export function generateStaticParams() {
  return getContentSlugs("portfolio").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getContent("portfolio", slug);
  if (!project) return {};
  const { title, summary, cover } = project.frontmatter;
  return pageMetadata({
    title,
    description: summary,
    path: `/portfolio/${slug}`,
    image: cover,
    type: "article",
  });
}

export default async function PortfolioDetailPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  if (!site.features.portfolio) notFound();
  const { slug } = await params;
  const project = await getContent("portfolio", slug);
  if (!project) notFound();

  const { frontmatter, Content } = project;
  return (
    <>
      <ArticleLayout
        eyebrow={
          <>
            {frontmatter.category}
            {frontmatter.client ? ` · ${frontmatter.client}` : ""}
            {" · "}
            <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
          </>
        }
        title={frontmatter.title}
        summary={frontmatter.summary}
        cover={frontmatter.cover}
        coverAlt={frontmatter.coverAlt}
        backHref="/portfolio"
        backLabel="Semua proyek"
      >
        <Content />
      </ArticleLayout>
      <Container className="pb-12 sm:pb-14 lg:pb-20">
        <ClosingCta />
      </Container>
    </>
  );
}
