export interface ProcessStep {
  label: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    label: "01 · DISKUSI AWAL",
    title: "Konsultasi gratis",
    description:
      "Ceritakan cara kerja dan kendala bisnis Kamu. Kami dengarkan dulu sebelum menawarkan solusi.",
  },
  {
    label: "02 · RANCANG DAN BANGUN",
    title: "Bertahap dan disepakati tertulis",
    description:
      "Ruang lingkup, biaya, dan jadwal disepakati di awal. Kamu dilibatkan di setiap tahap.",
  },
  {
    label: "03 · UJI DAN SEMPURNAKAN",
    title: "Revisi sesuai kesepakatan",
    description:
      "Kamu mencoba langsung, kami sempurnakan sesuai jumlah revisi yang disepakati.",
  },
  {
    label: "04 · SERAH TERIMA",
    title: "Tetap didampingi setelah selesai",
    description:
      "Semua akun dan akses menjadi milik Kamu. Termasuk pelatihan cara penggunaan, masa garansi, dan opsi maintenance bulanan.",
  },
];
