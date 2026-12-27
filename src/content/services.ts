export interface ServicePlan {
  name: string;
  /** Harga final dalam rupiah. */
  price: number;
  /** Tampilkan "Mulai" di depan harga. */
  startingFrom?: boolean;
  /** Paket yang ditonjolkan. Satu saja per layanan. */
  recommended?: boolean;
  /** Tiga pembeda utama, urutannya sama di semua paket satu layanan supaya mudah dibandingkan. */
  features: [string, string, string];
  duration: string;
  revisions: string;
  warranty: string;
}

/** Penawaran tunggal tanpa tier: discovery berbayar dulu, baru pembangunan. */
export interface CustomOffer {
  price: number;
  duration: string;
}

interface ServiceBase {
  slug: string;
  title: string;
  /** Tampil di kartu homepage dan di halaman /services. */
  summary: string;
  /** Biaya pihak ketiga yang dibayar klien, melanjutkan "Belum termasuk ...". */
  separateCosts: string;
}

/** Tiap layanan punya tiga paket atau satu penawaran custom, tidak keduanya. */
export type Service = ServiceBase &
  (
    | { plans: ServicePlan[]; offer?: undefined }
    | { offer: CustomOffer; plans?: undefined }
  );

export const services: Service[] = [
  {
    slug: "otomasi-bisnis",
    title: "Otomasi Bisnis",
    summary:
      "Rekap pesanan, pengingat, dan laporan yang berjalan otomatis. Tim kamu bekerja lebih cepat dan lebih akurat.",
    separateCosts: "server otomasi, WhatsApp API, dan API AI",
    plans: [
      {
        name: "Satu Alur",
        price: 3_000_000,
        features: [
          "1 alur otomatis",
          "Maks. 3 aplikasi tersambung",
          "Notifikasi dan rekap di Google Sheets",
        ],
        duration: "1-2 minggu",
        revisions: "1x revisi",
        warranty: "garansi bug 14 hari",
      },
      {
        name: "Multi Alur",
        price: 7_000_000,
        recommended: true,
        features: [
          "Maks. 3 alur, bisa bercabang",
          "Maks. 5 aplikasi tersambung",
          "Ditambah laporan otomatis",
        ],
        duration: "3 minggu",
        revisions: "2x revisi",
        warranty: "garansi bug 30 hari",
      },
      {
        name: "Alur Lengkap",
        price: 14_000_000,
        startingFrom: true,
        features: [
          "Maks. 6 alur, atau AI chatbot",
          "Maks. 8 aplikasi tersambung",
          "Ditambah dashboard sederhana",
        ],
        duration: "5-6 minggu",
        revisions: "3x revisi",
        warranty: "garansi bug 30 hari",
      },
    ],
  },
  {
    slug: "website-bisnis",
    title: "Website Bisnis",
    summary:
      "Company profile, katalog produk, atau halaman layanan yang rapi di semua perangkat, cepat dibuka, dan mudah ditemukan di pencarian Google.",
    separateCosts: "domain dan hosting",
    plans: [
      {
        name: "Landing Page",
        price: 3_000_000,
        features: [
          "1 halaman, maks. 6 section",
          "Desain custom",
          "Konten dari kamu",
        ],
        duration: "1-2 minggu",
        revisions: "1x revisi",
        warranty: "garansi bug 14 hari",
      },
      {
        name: "Company Profile",
        price: 7_000_000,
        recommended: true,
        features: [
          "Maks. 5 halaman",
          "Desain custom",
          "Konten dari kamu, kami rapikan",
        ],
        duration: "3 minggu",
        revisions: "2x revisi",
        warranty: "garansi bug 30 hari",
      },
      {
        name: "Website Lengkap",
        price: 12_000_000,
        startingFrom: true,
        features: [
          "Maks. 10 halaman, plus katalog atau blog",
          "Desain custom, isi bisa diubah sendiri",
          "Konten kami tulis, maks. 5 halaman",
        ],
        duration: "4-5 minggu",
        revisions: "3x revisi",
        warranty: "garansi bug 30 hari",
      },
    ],
  },
  {
    slug: "aplikasi-bisnis-custom",
    title: "Aplikasi Bisnis Custom",
    summary:
      "Aplikasi yang bisa dibuka di HP atau laptop, untuk pencatatan atau alat kerja yang dibuat sesuai kebutuhan bisnis kamu.",
    separateCosts: "domain dan server",
    offer: {
      price: 25_000_000,
      duration: "8 minggu",
    },
  },
];
