import type { ReactNode } from "react";

const report = [
  { label: "Penjualan", value: "Rp4.250.000" },
  { label: "Pesanan", value: "38" },
  { label: "Pengeluaran", value: "Rp1.100.000" },
  { label: "Stok menipis", value: "2 barang" },
];

// Dua saja: kolom ketiga di panel website tertutup mockup HP.
const products = ["Arabika Gayo", "Robusta Lampung"];

const stock = [
  { name: "Arabika 250 g", sold: 14, left: 5 },
  { name: "Robusta 250 g", sold: 9, left: 21 },
  { name: "Gula aren 1 kg", sold: 6, left: 12 },
  { name: "Susu UHT 1 L", sold: 17, left: 30 },
  { name: "Gelas 12 oz", sold: 38, left: 240 },
];

/** Panel contoh hasil di samping penjelasan layanan. Satu aksen neon per panel. */
function Panel({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-100 w-full overflow-hidden rounded-3xl border border-line bg-void shadow-glow-cyan sm:h-104"
    >
      <div className="pointer-events-none absolute inset-0 bg-neon-grid" />
      {children}
    </div>
  );
}

/** Laporan harian yang tersusun dan terkirim sendiri. */
function Automation() {
  return (
    <Panel>
      <div className="relative flex h-full flex-col items-center justify-center px-6">
        <p className="rounded-full border border-line bg-surface px-4 py-2 text-xs text-muted">
          Setiap hari, pukul 21.00
        </p>
        <span className="h-6 w-px bg-line" />
        <div className="w-full max-w-80 rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-neon text-void">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 20h16M7 16v-4M12 16V7M17 16v-6" />
              </svg>
            </span>
            <p className="text-sm font-semibold text-ink">Laporan hari ini</p>
          </div>
          <ul className="mt-4 divide-y divide-line border-t border-line text-xs sm:text-sm">
            {report.map((row) => (
              <li key={row.label} className="flex justify-between gap-4 py-2 text-muted">
                {row.label}
                <span className="tabular-nums text-ink">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <span className="h-6 w-px bg-line" />
        <p className="rounded-full border border-line bg-surface px-4 py-2 text-xs text-ink">
          Terkirim ke WhatsApp <span className="text-neon-cyan">✓</span>
        </p>
      </div>
    </Panel>
  );
}

/** Website katalog yang sama di laptop dan HP. */
function Website() {
  return (
    <Panel>
      <div className="absolute left-6 right-10 top-8 h-full rounded-t-2xl border border-line bg-surface sm:left-10 sm:right-20 sm:top-12">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-2 text-xs text-muted">bisniskamu.com</span>
        </div>
        <div className="p-5 sm:p-6">
          <p className="max-w-56 text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl">
            Kopi segar, disangrai setiap pagi
          </p>
          <div className="mt-3 h-1.5 w-1/2 rounded-full bg-line" />
          <div className="mt-2 h-1.5 w-2/5 rounded-full bg-line" />
          <div className="mt-6 grid grid-cols-3 gap-3">
            {products.map((product) => (
              <div key={product}>
                <div className="h-20 rounded-lg bg-line/60 sm:h-24" />
                <p className="mt-2 text-xs text-muted">{product}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 right-5 h-60 w-32 rounded-t-2xl border border-line bg-void p-3.5 shadow-2xl shadow-void sm:right-8 sm:h-72 sm:w-38 sm:p-4">
        <p className="text-xs font-bold leading-snug text-ink">
          Kopi segar, disangrai setiap pagi
        </p>
        <div className="mt-3 h-20 rounded-lg bg-line/60 sm:h-28" />
        <p className="mt-2 text-xs text-muted">{products[0]}</p>
        <p className="mt-3 rounded-full bg-neon py-1.5 text-center text-xs font-semibold text-void">
          Pesan
        </p>
      </div>
    </Panel>
  );
}

/** Aplikasi stok: tabel di laptop, form singkat di HP. */
function CustomApp() {
  return (
    <Panel>
      <div className="absolute left-6 right-10 top-8 h-full rounded-t-2xl border border-line bg-surface p-5 sm:left-10 sm:right-20 sm:top-12 sm:p-6">
        <p className="text-sm font-semibold text-ink">Catatan Stok</p>
        <div className="mt-4 grid grid-cols-[5.5rem_2rem_1fr] text-xs sm:grid-cols-[8rem_4rem_1fr] sm:text-sm">
          <span className="pb-2 text-muted">Barang</span>
          <span className="pb-2 text-right text-muted">Sisa</span>
          <span className="pb-2 text-right text-muted">Terjual</span>
          {stock.map((item) => (
            <div
              key={item.name}
              className="col-span-3 grid grid-cols-subgrid border-t border-line py-2.5 text-ink"
            >
              <span>{item.name}</span>
              <span className="text-right tabular-nums">{item.left}</span>
              <span className="text-right tabular-nums text-muted">{item.sold}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-4 right-5 h-46 w-36 rounded-t-2xl border border-line bg-void p-3.5 shadow-2xl shadow-void sm:right-8 sm:h-52 sm:w-42 sm:p-4">
        <p className="text-xs font-semibold text-ink">Tambah stok</p>
        <p className="mt-3 rounded-lg border border-line px-2.5 py-2 text-xs text-ink">
          Arabika 250 g
        </p>
        <p className="mt-2 rounded-lg border border-line px-2.5 py-2 text-xs tabular-nums text-ink">
          20
        </p>
        <p className="mt-3 rounded-full bg-neon py-1.5 text-center text-xs font-semibold text-void">
          Simpan
        </p>
      </div>
    </Panel>
  );
}

/** Contoh hasil tiap layanan di halaman /services, dipilih berdasarkan slug. */
export function ServicePreview({ slug }: { slug: string }) {
  switch (slug) {
    case "otomasi-bisnis":
      return <Automation />;
    case "website-bisnis":
      return <Website />;
    case "aplikasi-bisnis-custom":
      return <CustomApp />;
    default:
      return null;
  }
}
