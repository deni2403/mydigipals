import { notFound } from "next/navigation";
import { PortfolioCard } from "@/components/content/PortfolioCard";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Selected websites, brand identities, and campaigns we have built with our clients.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  if (!site.features.portfolio) notFound();
  const projects = await getAllContent("portfolio");

  return (
    <>
      <PageHeader
        title="Portfolio"
        description="A look at the websites, brands, and campaigns we've built together with our pals."
      />
      <Container className="py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <PortfolioCard key={project.slug} {...project} />
          ))}
        </div>
      </Container>
    </>
  );
}
