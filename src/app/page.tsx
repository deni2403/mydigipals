import { PortfolioCard } from "@/components/content/PortfolioCard";
import { AutomationCarousel } from "@/components/home/AutomationCarousel";
import { ClosingCta } from "@/components/home/ClosingCta";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { ServiceIllustration } from "@/components/home/ServiceIllustration";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";
import { getAllContent } from "@/lib/content";
import { site, whatsappUrl } from "@/lib/site";

const numberBadge =
  "flex h-10 w-10 flex-none items-center justify-center rounded-full bg-neon text-sm font-bold text-void shadow-glow-neon";

export default async function HomePage() {
  // Portfolio disembunyikan selama site.features.portfolio bernilai false.
  const projects = site.features.portfolio
    ? (await getAllContent("portfolio")).slice(0, 3)
    : [];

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
        <Container className="relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-32">
          <div>
            <p className="eyebrow">Partner digital untuk bisnis Anda</p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:mt-5 sm:text-5xl lg:text-6xl">
              Go digital{" "}
              <span className="block text-neon text-glow-neon">with your pals.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-pretty text-muted sm:mt-6 sm:text-lg">
              mydigipals hadir membantu bisnis kamu beralih dari kerja manual ke
              sistem digital yang rapi dan efisien. Didampingi seperti
              teman, dikerjakan secara profesional.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappUrl()}>Konsultasi Gratis</Button>
              <Button href="#layanan" variant="secondary">
                Lihat Layanan
              </Button>
            </div>
          </div>
          <AutomationCarousel />
        </Container>
      </section>

      {/* Ringkasan layanan */}
      <Section
        id="layanan"
        eyebrow="Layanan Kami"
        title="Otomasi, website, dan aplikasi yang membantu bisnis Kamu bertumbuh lebih cepat."
      >
        {/* Tiga kartu berukuran sama, cukup pendek supaya utuh di layar laptop.
            Di tablet kartu melebar: ilustrasi kiri, teks kanan. */}
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={service.slug}
              className="overflow-hidden p-0! transition hover:border-neon/60 hover:shadow-glow-neon sm:grid sm:grid-cols-2 lg:block"
            >
              <ServiceIllustration slug={service.slug} />
              <div className="border-t border-line p-6 sm:self-center sm:border-t-0 lg:border-t">
                <div className="flex items-center gap-3">
                  <span className={numberBadge}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-semibold text-ink sm:text-lg">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-pretty text-muted">{service.summary}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={whatsappUrl()}>Konsultasikan Kebutuhan Bisnis Kamu</Button>
          <Button href="/services" variant="secondary">
            Lihat Detail Layanan
          </Button>
        </div>
      </Section>

      {/* Highlight portfolio: tersembunyi sampai site.features.portfolio aktif dan ada proyek. */}
      {site.features.portfolio && projects.length > 0 && (
        <Section
          tinted
          eyebrow="Portfolio"
          title="Projects Yang Pernah Kami Kerjakan"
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
      )}

      {/* Cara kami bekerja + penutup ajakan konsultasi */}
      <Section
        tinted
        eyebrow="Cara Kami Bekerja"
        title="Teman kerja dengan langkah yang jelas"
        description="Komunikasi yang hangat, proses yang terukur."
      >
        <ProcessTimeline />
        <ClosingCta />
      </Section>
    </>
  );
}
