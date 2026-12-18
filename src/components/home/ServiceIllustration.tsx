import type { ReactNode } from "react";

const tasks = ["Rekap pesanan", "Pengingat jatuh tempo", "Laporan harian"];
const barHeights = ["h-5", "h-8", "h-6", "h-10", "h-9", "h-12", "h-16"];
const stock = [
  { name: "Kopi susu", count: 12 },
  { name: "Roti bakar", count: 8 },
  { name: "Teh melati", count: 25 },
];

/** Bidang ilustrasi di atas kartu layanan. Satu aksen neon saja per ilustrasi. */
function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-40 w-full overflow-hidden bg-void sm:h-full sm:min-h-40 lg:h-40"
    >
      {children}
    </div>
  );
}

/** Daftar tugas yang selesai sendiri dan grafik yang naik. */
function Automation() {
  return (
    <Frame>
      <div className="flex h-full items-center gap-6 p-6">
        <ul className="flex-none divide-y divide-line">
          {tasks.map((task) => (
            <li
              key={task}
              className="flex items-center justify-between gap-3 py-2 text-xs text-ink"
            >
              {task}
              <span className="text-neon-cyan">✓</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-1 items-end gap-1.5 border-b border-line">
          {barHeights.map((height, index) => (
            <span
              key={height}
              className={`${height} flex-1 ${
                index === barHeights.length - 1 ? "bg-neon" : "bg-line"
              }`}
            />
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Website yang sama di laptop dan HP. */
function Website() {
  return (
    <Frame>
      <div className="absolute left-6 right-12 top-6 h-full rounded-t-xl border border-line bg-surface">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="ml-2 text-xs text-muted">bisnisanda.com</span>
        </div>
        <div className="p-4">
          <div className="h-2.5 w-3/5 rounded-full bg-ink" />
          <div className="mt-3 h-1.5 w-4/5 rounded-full bg-line" />
          <div className="mt-2 h-1.5 w-2/3 rounded-full bg-line" />
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((box) => (
              <div key={box} className="aspect-square rounded-md bg-line/60" />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-3 right-6 h-31 w-20 rounded-t-xl border border-line bg-void p-3 shadow-2xl shadow-void">
        <div className="h-2 w-4/5 rounded-full bg-ink" />
        <div className="mt-2 h-1 rounded-full bg-line" />
        <div className="mt-1.5 h-1 w-2/3 rounded-full bg-line" />
        <div className="mt-3 h-3 rounded-full bg-neon" />
        <div className="mt-3 h-full rounded-md bg-line/60" />
      </div>
    </Frame>
  );
}

/** Aplikasi pencatatan stok di HP. */
function CustomApp() {
  return (
    <Frame>
      <div className="absolute left-1/2 top-5 h-full w-48 -translate-x-1/2 rounded-t-2xl border border-line bg-surface px-4 pt-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-ink">Catatan Stok</p>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neon text-void">
            <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 1v8M1 5h8" />
            </svg>
          </span>
        </div>
        <ul className="mt-2.5 divide-y divide-line border-t border-line">
          {stock.map((item) => (
            <li
              key={item.name}
              className="flex items-center justify-between py-1.5 text-xs text-muted"
            >
              {item.name}
              <span className="tabular-nums text-ink">{item.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

/** Ilustrasi kartu layanan, dipilih berdasarkan slug. */
export function ServiceIllustration({ slug }: { slug: string }) {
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
