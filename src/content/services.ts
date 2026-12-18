export interface Service {
  slug: string;
  title: string;
  summary: string;
  /** Poin detail untuk halaman /services. Opsional, belum diisi. */
  points?: string[];
}

export const services: Service[] = [
  {
    slug: "otomasi-bisnis",
    title: "Otomasi Bisnis",
    summary:
      "Rekap pesanan, pengingat, dan laporan yang berjalan otomatis. Tim Anda bekerja lebih cepat dan lebih akurat.",
  },
  {
    slug: "website-bisnis",
    title: "Website Bisnis",
    summary:
      "Company profile, katalog produk, atau halaman layanan yang rapi di semua perangkat, cepat dibuka, dan mudah ditemukan di pencarian Google.",
  },
  {
    slug: "aplikasi-bisnis-custom",
    title: "Aplikasi Bisnis Custom",
    summary:
      "Aplikasi yang bisa dibuka di HP atau laptop, untuk pencatatan atau alat kerja yang dibuat sesuai kebutuhan bisnis Kamu.",
  },
];
