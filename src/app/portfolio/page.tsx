import { notFound } from "next/navigation";
import { PortfolioCard } from "@/components/content/PortfolioCard";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getAllContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Portfolio",
  description: "Contoh otomasi, website, dan aplikasi buatan mydigipals.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  if (!site.features.portfolio) notFound();
  const projects = await getAllContent("portfolio");

  return (
    <>
      <PageHeader
        title="Lihat hasil kerja kami."
        description="Contoh otomasi, website, dan aplikasi buatan mydigipals."
      />
      <Section>
        {projects.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
            {projects.map((project) => (
              <PortfolioCard key={project.slug} {...project} heading="h2" />
            ))}
          </div>
        ) : (
          // Tampil selama src/content/portfolio belum berisi file .mdx.
          <div className="flex flex-col items-start">
            <h2 className="text-xl font-bold tracking-tight text-balance text-ink sm:text-2xl lg:text-3xl">
              Proyek kami segera tampil di sini
            </h2>
            <p className="mt-3 max-w-lg text-md lg:text-base text-pretty text-muted">
              Sambil menunggu, kamu bisa melihat apa saja yang bisa kami buat beserta
              harganya.
            </p>
            <Button href="/services" variant="secondary" className="mt-6">
              Lihat Layanan
            </Button>
          </div>
        )}
        <ClosingCta />
      </Section>
    </>
  );
}
