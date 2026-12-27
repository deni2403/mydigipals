import { ClosingCta } from "@/components/home/ClosingCta";
import { ConnectedApps } from "@/components/services/ConnectedApps";
import { ServicePricing } from "@/components/services/ServicePricing";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Layanan",
  description:
    "Paket dan harga otomasi kerja harian, website, dan aplikasi custom untuk bisnis kamu. Mulai dari konsultasi gratis.",
  path: "/services",
});

/** Ketentuan yang berlaku untuk semua layanan. Jaga supaya sejalan dengan content/process.ts. */
const terms = [
  {
    title: "Biaya pihak ketiga",
    text: "Domain, hosting, dan sejenisnya kamu bayar langsung ke penyedianya, dengan akun atas nama kamu.",
  },
  {
    title: "Waktu pengerjaan",
    text: "Dihitung sejak DP dan materi lengkap kami terima.",
  },
  {
    title: "Setelah selesai",
    text: "Kami ajari cara pakainya. Maintenance bulanan tersedia kalau kamu butuh.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Pilih layanan yang paling dibutuhkan bisnis kamu."
        description="Otomasi untuk kerja harian, website untuk menjangkau pelanggan, atau aplikasi yang dibuat khusus untuk tim kamu."
      />

      {services.map((service, index) => (
        <Section
          key={service.slug}
          id={service.slug}
          tinted={index % 2 === 1}
          title={service.title}
          description={service.summary}
        >
          {service.slug === "otomasi-bisnis" && <ConnectedApps />}
          <ServicePricing service={service} />
        </Section>
      ))}

      <Section tinted title="Berlaku untuk semua layanan">
        <dl className="grid gap-6 sm:grid-cols-3 lg:gap-8">
          {terms.map((term) => (
            <div key={term.title}>
              <dt className="text-md lg:text-base font-semibold text-ink">{term.title}</dt>
              <dd className="mt-2 text-sm text-pretty text-muted">{term.text}</dd>
            </div>
          ))}
        </dl>
        <ClosingCta />
      </Section>
    </>
  );
}
