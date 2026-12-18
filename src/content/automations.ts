export type AutomationIcon =
  | "cart"
  | "table"
  | "chat"
  | "invoice"
  | "bell"
  | "box"
  | "list"
  | "calendar"
  | "clock"
  | "chart";

export interface AutomationStep {
  icon: AutomationIcon;
  title: string;
  detail: string;
}

export interface AutomationCase {
  id: string;
  /** Nama otomasi, tampil sebagai judul kartu. Usahakan muat satu baris di HP. */
  title: string;
  /** Selalu 3 langkah: pemicu, proses otomatis, hasil. */
  steps: [AutomationStep, AutomationStep, AutomationStep];
}

/** Contoh alur otomasi di carousel hero, berganti sesuai urutan di bawah. */
export const automationCases: AutomationCase[] = [
  {
    id: "pesanan",
    title: "Otomasi Pesanan",
    steps: [
      {
        icon: "cart",
        title: "Pesanan masuk",
        detail: "Pesanan #1024 · Rp250.000",
      },
      {
        icon: "table",
        title: "Tercatat otomatis",
        detail: "Rekap penjualan diperbarui",
      },
      {
        icon: "chat",
        title: "Notifikasi WhatsApp terkirim",
        detail: "Pelanggan dan tim langsung tahu",
      },
    ],
  },
  {
    id: "tagihan",
    title: "Otomasi Penagihan",
    steps: [
      {
        icon: "invoice",
        title: "Tagihan hampir jatuh tempo",
        detail: "Tagihan #0231 · 3 hari lagi",
      },
      {
        icon: "bell",
        title: "Pengingat disiapkan",
        detail: "Nama dan nominal terisi otomatis",
      },
      {
        icon: "chat",
        title: "Pengingat WhatsApp terkirim",
        detail: "Tidak ada tagihan yang terlewat",
      },
    ],
  },
  {
    id: "stok",
    title: "Otomasi Stok Barang",
    steps: [
      {
        icon: "box",
        title: "Stok hampir habis",
        detail: "Kopi Arabika 250 g · sisa 5",
      },
      {
        icon: "list",
        title: "Masuk daftar belanja",
        detail: "Jumlah dihitung dari penjualan",
      },
      {
        icon: "chat",
        title: "Tim pembelian diberi tahu",
        detail: "Stok diisi sebelum kosong",
      },
    ],
  },
  {
    id: "jadwal",
    title: "Otomasi Reservasi",
    steps: [
      {
        icon: "calendar",
        title: "Reservasi baru masuk",
        detail: "Kamis, 14.00 · 2 orang",
      },
      {
        icon: "clock",
        title: "Jadwal tim terisi",
        detail: "Jam yang sama tidak bentrok",
      },
      {
        icon: "chat",
        title: "Konfirmasi WhatsApp terkirim",
        detail: "Pengingat H-1 ikut dijadwalkan",
      },
    ],
  },
  {
    id: "laporan",
    title: "Otomasi Laporan Harian",
    steps: [
      {
        icon: "clock",
        title: "Toko tutup pukul 21.00",
        detail: "Data hari ini terkumpul",
      },
      {
        icon: "chart",
        title: "Laporan harian disusun",
        detail: "Penjualan, stok, dan pengeluaran",
      },
      {
        icon: "chat",
        title: "Laporan terkirim ke Anda",
        detail: "Tinggal dibaca di WhatsApp",
      },
    ],
  },
];
