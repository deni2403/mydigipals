export interface Service {
  slug: string;
  title: string;
  summary: string;
  /** Contoh hasil kerja, tampil sebagai daftar centang di halaman /services. */
  points: string[];
  /** Kondisi bisnis yang cocok, melanjutkan kalimat "Cocok kalau ...". */
  fit: string;
}

export const services: Service[] = [
  {
    slug: "otomasi-bisnis",
    title: "Otomasi Bisnis",
    summary:
      "Rekap pesanan, pengingat, dan laporan yang berjalan otomatis. Tim Anda bekerja lebih cepat dan lebih akurat.",
    points: [
      "Pesanan masuk langsung tercatat di rekap penjualan",
      "Pengingat tagihan dan reservasi terkirim lewat WhatsApp",
      "Pemberitahuan sebelum stok habis",
      "Laporan harian tersusun sendiri",
    ],
    fit: "tim Kamu masih menyalin data yang sama dari chat ke Excel setiap hari.",
  },
  {
    slug: "website-bisnis",
    title: "Website Bisnis",
    summary:
      "Company profile, katalog produk, atau halaman layanan yang rapi di semua perangkat, cepat dibuka, dan mudah ditemukan di pencarian Google.",
    points: [
      "Company profile, katalog produk, atau halaman layanan",
      "Tampilan yang menyesuaikan layar HP, tablet, dan laptop",
      "Struktur halaman yang mudah dibaca Google",
      "Tombol WhatsApp supaya pengunjung bisa langsung bertanya",
    ],
    fit: "calon pelanggan sering menanyakan hal yang sama, atau belum bisa menemukan bisnis Kamu di Google.",
  },
  {
    slug: "aplikasi-bisnis-custom",
    title: "Aplikasi Bisnis Custom",
    summary:
      "Aplikasi yang bisa dibuka di HP atau laptop, untuk pencatatan atau alat kerja yang dibuat sesuai kebutuhan bisnis Kamu.",
    points: [
      "Pencatatan stok, pesanan, atau pelanggan di satu tempat",
      "Alur dan istilah mengikuti cara kerja tim Kamu",
      "Bisa dipakai dari HP di lapangan maupun laptop di kantor",
      "Hak akses berbeda untuk pemilik dan tim",
    ],
    fit: "aplikasi yang sudah jadi terasa terlalu rumit, atau tidak pas dengan cara kerja Kamu.",
  },
];
