import { PostCard } from "@/components/content/PostCard";
import { ClosingCta } from "@/components/home/ClosingCta";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getAllContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Tips singkat seputar website dan go digital yang bisa langsung dicoba untuk bisnis kamu.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getAllContent("blog");

  return (
    <>
      <PageHeader
        title="Tips go digital untuk bisnis kamu."
        description="Bahasan singkat yang bisa langsung dicoba, tanpa istilah yang rumit."
      />
      <Section>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
        <ClosingCta />
      </Section>
    </>
  );
}
