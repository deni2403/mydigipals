import { Button } from "@/components/ui/Button";
import type { CustomOffer, Service, ServicePlan } from "@/content/services";
import { whatsappUrl } from "@/lib/site";

const card = "rounded-2xl border bg-void p-6";

/** 7000000 menjadi "Rp7.000.000". */
function formatRupiah(amount: number) {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

function Price({ amount, startingFrom }: { amount: number; startingFrom?: boolean }) {
  return (
    <p className="text-2xl font-bold tracking-tight tabular-nums text-ink">
      {startingFrom && (
        <span className="mr-1.5 text-sm font-medium tracking-normal text-muted">Mulai</span>
      )}
      {formatRupiah(amount)}
    </p>
  );
}

function PlanCard({ plan, service }: { plan: ServicePlan; service: string }) {
  return (
    <li
      className={`flex flex-col ${card} ${
        plan.recommended ? "border-neon/50 shadow-glow-neon" : "border-line"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink sm:text-lg">{plan.name}</h3>
        {plan.recommended && (
          <span className="rounded-full bg-neon px-3 py-1 text-xs font-semibold text-void">
            Kami sarankan
          </span>
        )}
      </div>
      <p className="mt-1 mb-4 text-sm text-muted">{plan.tagline}</p>
      <Price amount={plan.price} startingFrom={plan.startingFrom} />
      <ul className="mt-6 mb-6 space-y-2 text-sm text-ink">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {/* mt-auto: tombol sejajar walau ada fitur yang jadi dua baris. */}
      <p className="mt-auto text-xs text-muted">
        {[plan.duration, plan.revisions, plan.warranty].join(" · ")}
      </p>
      <Button
        href={whatsappUrl(
          `Halo mydigipals, saya tertarik dengan paket ${plan.name} (${service}).`,
        )}
        variant={plan.recommended ? "primary" : "secondary"}
        className={`mt-5 w-full ${plan.recommended ? "border border-neon" : ""}`}
      >
        Tanya {plan.name}
      </Button>
    </li>
  );
}

function OfferCard({ offer, service }: { offer: CustomOffer; service: string }) {
  return (
    <div
      className={`flex flex-col gap-6 ${card} border-line sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12`}
    >
      <div>
        <Price amount={offer.price} startingFrom />
        <p className="mt-3 max-w-xl text-sm text-pretty text-muted">
          Diawali discovery berbayar untuk memetakan kebutuhan kamu. Biayanya dipotong dari
          harga aplikasi kalau lanjut. Pengerjaan minimal {offer.duration}.
        </p>
      </div>
      <Button
        href={whatsappUrl(`Halo mydigipals, saya ingin konsultasi soal ${service}.`)}
        className="flex-none"
      >
        Mulai dari Konsultasi Gratis
      </Button>
    </div>
  );
}

/** Harga sebuah layanan: tiga paket, atau satu penawaran custom. */
export function ServicePricing({ service }: { service: Service }) {
  return (
    <>
      {service.plans ? (
        <ul className="grid gap-6 lg:grid-cols-3">
          {service.plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} service={service.title} />
          ))}
        </ul>
      ) : (
        <OfferCard offer={service.offer} service={service.title} />
      )}
      <p className="mt-6 text-sm text-pretty text-muted">
        Belum termasuk {service.separateCosts}.
      </p>
    </>
  );
}
