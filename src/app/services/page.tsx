import { ClosingCta } from "@/components/home/ClosingCta";
import { ServicePreview } from "@/components/services/ServicePreview";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Layanan",
  description:
    "Otomasi kerja harian, website, dan aplikasi custom untuk bisnis Kamu. Mulai dari konsultasi gratis.",
  path: "/services",
});

/** Ringkasan dari langkah kerja di content/process.ts. Jaga supaya isinya tetap sejalan. */
const included = [
  {
    title: "Konsultasi gratis",
    text: "Kami dengarkan dulu kendalanya sebelum menawarkan solusi.",
  },
  {
    title: "Kesepakatan tertulis",
    text: "Ruang lingkup, biaya, jadwal, dan jumlah revisi jelas sejak awal.",
  },
  {
    title: "Akun milik Kamu",
    text: "Semua akun dan akses diserahkan ke Kamu setelah proyek selesai.",
  },
  {
    title: "Pelatihan dan garansi",
    text: "Kami ajari cara pakainya. Maintenance bulanan tersedia kalau perlu.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Pilih bagian bisnis yang mau Kamu bereskan dulu."
        description="Kami membuat otomasi, website, dan aplikasi. Bisa mulai dari satu, lalu ditambah saat bisnis Kamu butuh."
      />

      {/* Satu section per layanan. Di desktop posisi panel bergantian kanan dan kiri. */}
      {services.map((service, index) => {
        const flipped = index % 2 === 1;
        return (
          <Section key={service.slug} id={service.slug} tinted={flipped}>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={flipped ? "lg:order-last" : undefined}>
                <h2 className="text-2xl font-bold tracking-tight text-balance text-ink sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-3 text-base text-pretty text-muted sm:mt-4 sm:text-lg">
                  {service.summary}
                </p>
                <ul className="mt-6 space-y-3 text-base text-ink">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="text-neon-cyan">
                        ✓
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-6 text-base text-pretty text-muted">
                  <span className="font-semibold text-ink">Cocok kalau</span>{" "}
                  {service.fit}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row">
                  <Button
                    href={whatsappUrl(
                      `Halo mydigipals, saya ingin konsultasi soal ${service.title}.`,
                    )}
                  >
                    Konsultasi {service.title}
                  </Button>
                </div>
              </div>
              <ServicePreview slug={service.slug} />
            </div>
          </Section>
        );
      })}

      <Section tinted title="Yang Kamu dapatkan di setiap layanan">
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {included.map((item) => (
            <div key={item.title} className="border-t border-line pt-5">
              <dt className="text-base font-semibold text-ink sm:text-lg">
                {item.title}
              </dt>
              <dd className="mt-2 text-sm text-pretty text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
        <ClosingCta />
      </Section>
    </>
  );
}
