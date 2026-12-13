import { PortfolioCard } from "@/components/content/PortfolioCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";
import { getAllContent } from "@/lib/content";
import { site } from "@/lib/site";

export default async function HomePage() {
  const projects = (await getAllContent("portfolio")).slice(0, 3);

  return (
    <>
      {/* Hero: latar neon + grid tipis (lihat bagian "Efek tema neon" di globals.css). */}
      <section className="relative overflow-hidden bg-neon-hero">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-neon-grid"
        />
        {/* Garis neon di bawah header, supaya hero terpisah jelas dari header. */}
        <div aria-hidden="true" className="neon-divider absolute inset-x-0 top-0" />
        <Container className="relative py-20 sm:py-28">
          <p className="eyebrow">Digital partner for growing businesses</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight text-ink sm:text-6xl">
            Go digital{" "}
            <span className="text-neon text-glow-neon">with your pals.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            {site.name} helps small and growing businesses build a friendly,
            professional presence online: websites, brand design, and digital
            marketing, all in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/services">Explore our services</Button>
            <Button href="/portfolio" variant="secondary">
              See our work
            </Button>
          </div>
        </Container>
      </section>

      {/* Ringkasan layanan */}
      <Section
        eyebrow="What we do"
        title="Everything you need to go digital"
        description="From your first website to your next campaign, we handle the digital side so you can focus on your business."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card
              key={service.slug}
              className="transition hover:border-neon/60 hover:shadow-glow-neon"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neon text-sm font-bold text-void shadow-glow-neon">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{service.summary}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/services" variant="secondary">
            All services
          </Button>
        </div>
      </Section>

      {/* Highlight portfolio */}
      <Section
        tinted
        eyebrow="Selected work"
        title="Projects we're proud of"
        description="A few recent projects from our portfolio."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <PortfolioCard key={project.slug} {...project} />
          ))}
        </div>
        <div className="mt-8">
          <Button href="/portfolio" variant="secondary">
            View all projects
          </Button>
        </div>
      </Section>

      {/* CTA kontak */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-neon/40 bg-void px-6 py-14 text-center shadow-glow-neon sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-neon-grid"
            />
            <h2 className="relative text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Ready to go <span className="text-neon text-glow-neon">digital?</span>
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-muted">
              Tell us about your business and let&apos;s figure out the next
              step together.
            </p>
            <div className="relative mt-8">
              <Button href={`mailto:${site.contact.email}`}>Contact us</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
