import Link from "next/link";
import { PalsDiagram } from "@/components/about/PalsDiagram";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";
import { team } from "@/content/team";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tentang Kami",
  description:
    "Kenalan dengan mydigipals, teman bisnis kamu untuk beralih dari kerja manual ke sistem digital yang rapi.",
  path: "/about",
});

// TODO: pastikan visi dan misi ini sesuai dengan arah mydigipals.
const direction = [
  {
    title: "Visi",
    text: "Setiap bisnis, kecil maupun besar, bisa bekerja dengan sistem digital yang rapi tanpa merasa sendirian.",
  },
  {
    title: "Misi",
    text: "Membuat go digital terasa mudah lewat saran yang jujur, bahasa yang sederhana, dan hasil yang langsung terpakai.",
  },
];

/** Janji ke klien. Jaga supaya sejalan dengan content/process.ts. */
const promises = [
  {
    title: "Mendengar dulu",
    text: "Kami pahami cara kerja dan kendala kamu sebelum menawarkan solusi.",
  },
  {
    title: "Jelas sejak awal",
    text: "Ruang lingkup, biaya, dan jadwal disepakati tertulis. Kamu dilibatkan di setiap tahap.",
  },
  {
    title: "Milik kamu",
    text: "Semua akun dan akses menjadi milik kamu, jadi kamu tidak bergantung pada kami.",
  },
  {
    title: "Tetap ditemani",
    text: "Ada pelatihan cara pakai, masa garansi, dan maintenance bulanan kalau kamu butuh.",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Teman bisnis kamu untuk go digital."
        description="Kami membantu bisnis beralih dari kerja manual ke sistem digital yang rapi dan efisien."
      />

      {/* Cerita singkat, visi, dan misi */}
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-balance text-ink sm:text-2xl lg:text-3xl">
              Digital, tapi rasanya seperti dibantu teman
            </h2>
            <div className="mt-3 space-y-3 lg:mt-4 lg:space-y-4 text-md lg:text-base text-pretty text-muted">
              <p>
                Banyak bisnis sudah berjalan baik, tapi pesanannya masih dicatat manual,
                laporannya disusun satu per satu, dan pelanggannya sulit menemukan mereka
                di Google.
              </p>
              <p>
                mydigipals hadir untuk membereskan itu bersama kamu. Kamu yang paling paham
                bisnisnya, kami yang membuat sistemnya. Didampingi seperti teman,
                dikerjakan secara profesional.
              </p>
            </div>
          </div>
          <PalsDiagram />
        </div>
        <dl className="mt-8 grid gap-6 border-t border-line pt-6 lg:mt-12 lg:pt-8 sm:grid-cols-2 lg:gap-12">
          {direction.map((item) => (
            <div key={item.title}>
              <dt className="text-sm font-semibold text-neon-cyan">{item.title}</dt>
              <dd className="mt-2 text-md lg:text-base font-semibold text-pretty text-ink">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tinted title="Yang bisa kamu harapkan dari kami">
        <dl className="grid gap-6 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-8">
          {promises.map((promise) => (
            <div key={promise.title}>
              <dt className="text-md lg:text-base font-semibold text-ink">{promise.title}</dt>
              <dd className="mt-2 max-w-md text-sm text-pretty text-muted">{promise.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Tersembunyi sampai content/team.ts diisi. */}
      {team.length > 0 && (
        <Section title="Kenalan dengan tim kami">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <li key={member.name}>
                <Card className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-neon/40 bg-neon/10 text-lg font-bold text-neon"
                  >
                    {initials(member.name)}
                  </span>
                  <div>
                    <h3 className="text-md lg:text-base font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="text-sm text-muted">{member.role}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tinted={team.length > 0} title="Yang kami kerjakan">
        <ul className="divide-y divide-line border-y border-line">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                className="group grid gap-2 py-4 lg:py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon lg:grid-cols-[1fr_2fr_auto] lg:items-center lg:gap-8"
              >
                <h3 className="text-md lg:text-base font-semibold text-ink transition-colors group-hover:text-neon">
                  {service.title}
                </h3>
                <p className="text-sm text-pretty text-muted">{service.summary}</p>
                <span className="mt-1 text-sm font-semibold text-neon-cyan lg:mt-0">
                  Lihat detail
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ClosingCta />
      </Section>
    </>
  );
}
