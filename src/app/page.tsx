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
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent-300/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-40 h-80 w-80 rounded-full bg-brand-200/50 blur-3xl"
        />
        <Container className="relative py-20 sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Digital partner for growing businesses
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight text-ink sm:text-6xl">
            Go digital <span className="text-brand-600">with your pals.</span>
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
            <Card key={service.slug}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">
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
          <div className="rounded-3xl bg-brand-900 px-6 py-14 text-center sm:px-12">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to go digital?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-100">
              Tell us about your business and let&apos;s figure out the next
              step together.
            </p>
            <div className="mt-8">
              <Button href={`mailto:${site.contact.email}`} variant="accent">
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
