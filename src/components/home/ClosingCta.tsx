import { Button } from "@/components/ui/Button";
import { site, whatsappUrl } from "@/lib/site";

/** Kotak ajakan penutup di bawah "Cara Kami Bekerja". */
export function ClosingCta() {
  return (
    <div className="relative mt-10 overflow-hidden rounded-3xl border border-neon/40 bg-void px-5 py-8 shadow-glow-neon sm:px-8 lg:mt-14 lg:px-10 lg:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-neon-grid"
      />
      <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:gap-12 lg:text-left">
        <div className="max-w-md">
          <h3 className="text-lg font-bold tracking-tight text-ink sm:text-xl lg:text-2xl">
            Siap {" "}
            <span className="text-neon text-glow-neon">go digital?</span>
          </h3>
          <p className="mt-2 text-md lg:text-base text-pretty text-muted">
            Ceritakan satu hal yang paling bikin repot di bisnis kamu dan kita cari
            jalan keluarnya bareng.
          </p>
        </div>
        <div className="w-full flex-none sm:w-auto">
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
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
