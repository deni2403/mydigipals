import { PortfolioCard } from "@/components/content/PortfolioCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";
import { getAllContent } from "@/lib/content";
import { site } from "@/lib/site";

/** Eyebrow section di homepage: teks navy dengan garis kuning kecil di depannya. */
const eyebrowNavy =
  "flex items-center gap-2 text-navy/70 before:h-0.5 before:w-6 before:rounded-full before:bg-sun";

export default async function HomePage() {
  const projects = (await getAllContent("portfolio")).slice(0, 3);

  return (
    <>
      {/* Hero */}
      {/* Krem kekuningan ke putih, kontras dengan header navy; cahaya kuning di pojok kanan atas. */}
      <section className="relative overflow-hidden bg-linear-to-b from-sun/15 to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sun/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-40 h-80 w-80 rounded-full bg-navy/5 blur-3xl"
        />
        <Container className="relative py-20 sm:py-28">
          <p
            className={`text-sm font-semibold uppercase tracking-wider ${eyebrowNavy}`}
          >
            Digital partner for growing businesses
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight text-navy sm:text-6xl">
            Go digital{" "}
            {/* Stabilo kuning di bawah teks; kuning tidak dipakai sebagai warna teks di latar terang. */}
            <span className="box-decoration-clone bg-linear-to-t from-sun from-35% to-transparent to-35% px-1">
              with your pals.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-navy/70">
            {site.name} helps small and growing businesses build a friendly,
            professional presence online: websites, brand design, and digital
            marketing, all in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/services" variant="navy">
              Explore our services
            </Button>
            <Button href="/portfolio" variant="outlineNavy">
              See our work
            </Button>
          </div>
        </Container>
      </section>

      {/* Ringkasan layanan */}
      <Section
        eyebrowClassName={eyebrowNavy}
        eyebrow="What we do"
        title="Everything you need to go digital"
        description="From your first website to your next campaign, we handle the digital side so you can focus on your business."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={service.slug}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sun text-sm font-bold text-navy">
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
          <Button href="/services" variant="outlineNavy">
            All services
          </Button>
        </div>
      </Section>

      {/* Highlight portfolio */}
      <Section
        className="bg-ivory"
        eyebrowClassName={eyebrowNavy}
        eyebrow="Selected work"
        title="Projects we're proud of"
        description="A few recent projects from our portfolio."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <PortfolioCard key={project.slug} {...project} tone="navy" />
          ))}
        </div>
        <div className="mt-8">
          <Button href="/portfolio" variant="outlineNavy">
            View all projects
          </Button>
        </div>
      </Section>

      {/* CTA kontak */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-xl -translate-x-1/2 rounded-full bg-sun/15 blur-3xl"
            />
            <h2 className="relative text-3xl font-bold tracking-tight text-ivory sm:text-4xl">
              Ready to go digital?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-ivory/70">
              Tell us about your business and let&apos;s figure out the next
              step together.
            </p>
            <div className="relative mt-8">
              <Button href={`mailto:${site.contact.email}`} variant="sun">
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
