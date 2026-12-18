import { Button } from "@/components/ui/Button";
import { site, whatsappUrl } from "@/lib/site";

/** Kotak ajakan penutup di bawah "Cara Kami Bekerja". */
export function ClosingCta() {
  return (
    <div className="relative mt-16 overflow-hidden rounded-3xl border border-neon/40 bg-void px-6 py-12 shadow-glow-neon sm:mt-20 sm:px-12 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-neon-grid"
      />
      <div className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:gap-12 lg:text-left">
        <div className="max-w-lg">
          <h3 className="text-xl font-bold tracking-tight text-ink sm:text-3xl">
            Siap {" "}
            <span className="text-neon text-glow-neon">go digital?</span>
          </h3>
          <p className="mt-3 text-base text-pretty text-muted sm:mt-4 sm:text-lg">
            Ceritakan satu hal yang paling bikin repot di bisnis Kamu dan kita cari
            jalan keluarnya bareng.
          </p>
        </div>
        <div className="w-full flex-none sm:w-auto">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappUrl()}>Chat via WhatsApp</Button>
            <Button
              href={whatsappUrl(site.contact.whatsappProblemMessage)}
              variant="secondary"
            >
              Ceritakan Kendala
            </Button>
          </div>
          <p className="mt-4 text-center text-xs text-balance text-muted">
            Konsultasi gratis, tanpa komitmen. Durasi ±30 menit.
          </p>
        </div>
      </div>
    </div>
  );
}
