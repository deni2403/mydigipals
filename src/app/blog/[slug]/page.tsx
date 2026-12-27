import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Container } from "@/components/ui/Container";
import { formatDate, getContent, getContentSlugs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// Semua slug di-generate saat build; slug lain langsung 404 (tanpa render saat runtime).
export const dynamicParams = false;

export function generateStaticParams() {
  return getContentSlugs("blog").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getContent("blog", slug);
  if (!post) return {};
  const { title, summary, cover } = post.frontmatter;
  return pageMetadata({
    title,
    description: summary,
    path: `/blog/${slug}`,
    image: cover,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getContent("blog", slug);
  if (!post) notFound();

  const { frontmatter, Content } = post;
  return (
    <>
      <ArticleLayout
        eyebrow={
          <>
            <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
            {frontmatter.author ? ` · ${frontmatter.author}` : ""}
          </>
        }
        title={frontmatter.title}
        summary={frontmatter.summary}
        cover={frontmatter.cover}
        coverAlt={frontmatter.coverAlt}
        backHref="/blog"
        backLabel="Semua artikel"
      >
        <Content />
      </ArticleLayout>
      <Container className="pb-12 sm:pb-14 lg:pb-20">
        <ClosingCta />
      </Container>
    </>
  );
}
