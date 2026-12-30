/** Contoh kasus: distributor yang menerima pesanan per cabang, jumlah dalam karton. */
const orders = [
  { branch: "Surabaya", quantity: 350, status: "Diproses" },
  { branch: "Medan", quantity: 120, status: "Dikirim" },
];

const row = "flex items-center gap-2 py-2";
// Di HP yang sangat sempit, jumlah disembunyikan supaya nama cabang tidak terpotong.
const quantity = "tabular-nums max-[22rem]:hidden";
const status = "text-right min-[22rem]:w-12";

/**
 * Chat pesanan pelanggan di HP yang langsung tercatat di daftar pesanan bisnis.
 * Gerakannya memakai `order-*` di globals.css. Tanpa animasi, tampil keadaan akhirnya.
 */
export function OrderFlowIllustration() {
  return (
    <div
      role="img"
      aria-label="Pesanan 200 karton dari pelanggan lewat chat tercatat otomatis di daftar pesanan bisnis"
      className="order-flow relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-line bg-void p-4 shadow-glow-cyan lg:p-5"
    >
      <div className="pointer-events-none absolute inset-0 bg-neon-grid" />
      <p className="relative flex items-center justify-center gap-2 text-xs font-semibold text-neon-cyan">
        <span className="h-2 w-2 rounded-full bg-neon-cyan" />
        Dicatat otomatis
      </p>

      <div className="relative mt-4 flex items-center text-xs">
        {/* HP pelanggan */}
        <div className="w-[36%] flex-none rounded-2xl border border-line bg-surface p-2 pb-4 lg:p-2.5 lg:pb-5">
          <div className="mx-auto h-1 w-8 rounded-full bg-line" />
          <p className="mt-2 border-b border-line pb-2 text-center text-muted">Pelanggan</p>
          <p className="order-chat ml-2 mt-3 rounded-xl rounded-br-sm bg-ivory p-2 text-void max-[22rem]:ml-0">
            Order 200 karton untuk cabang Bandung
          </p>
          <p className="order-reply mr-2 mt-2 rounded-xl rounded-bl-sm bg-neon p-2 text-void max-[22rem]:mr-0">
            Pesanan tercatat, dikirim besok
          </p>
        </div>

        {/* Jalur pesanan dari HP ke laptop */}
        <div className="relative h-0.5 w-6 flex-none bg-line sm:w-8">
          <div className="order-dot absolute inset-x-0 -top-1 flex justify-end">
            <span className="h-2.5 w-2.5 rounded-full bg-neon shadow-glow-neon" />
          </div>
        </div>

        {/* Laptop tim bisnis */}
        <div className="min-w-0 flex-1">
          <div className="rounded-t-xl border border-line bg-surface px-2.5 pb-1 lg:px-3">
            <p className="border-b border-line py-2 text-muted">Pesanan terbaru</p>
            <ul className="divide-y divide-line">
              {orders.map((order) => (
                <li key={order.branch} className={`${row} text-ink`}>
                  <span className="flex-1 truncate">{order.branch}</span>
                  <span className={quantity}>{order.quantity}</span>
                  <span className={`${status} text-muted`}>{order.status}</span>
                </li>
              ))}
              <li className={`${row} order-row font-semibold text-neon`}>
                <span className="flex-1 truncate">Bandung</span>
                <span className={quantity}>200</span>
                <span className={status}>Baru</span>
              </li>
            </ul>
            <p className="flex justify-between border-t border-line py-2 text-muted">
              Pesanan hari ini
              {/* Angka lama dan baru ditumpuk, lalu bergantian saat pesanan masuk. */}
              <span className="grid text-right font-semibold tabular-nums text-ink">
                <span className="order-count-old col-start-1 row-start-1 opacity-0">47</span>
                <span className="order-row col-start-1 row-start-1">48</span>
              </span>
            </p>
          </div>
          <div className="-mx-1 h-2 rounded-b-lg bg-line" />
        </div>
      </div>
    </div>
  );
}
