import { PostCard } from "@/components/content/PostCard";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Practical tips on websites, branding, and digital marketing for growing businesses.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getAllContent("blog");

  return (
    <>
      <PageHeader
        title="Blog"
        description="Practical tips on websites, branding, and digital marketing."
      />
      <Container className="py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
      </Container>
    </>
  );
}
