/**
 * Konfigurasi global situs. Ubah informasi bisnis di satu tempat ini.
 */

/** Saklar fitur. Ubah ke true untuk menampilkan kembali Portfolio. */
const features = {
  portfolio: false,
};

export const site = {
  name: "mydigipals",
  description: "go digital with your pals",
  // Isi NEXT_PUBLIC_SITE_URL saat build agar canonical, sitemap, dan OG URL benar.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Tahun berdiri, dipakai di copyright footer.
  since: 2026,
  features,
  nav: [
    { label: "Beranda", href: "/" },
    { label: "Layanan", href: "/services" },
    ...(features.portfolio ? [{ label: "Portfolio", href: "/portfolio" }] : []),
    { label: "Tentang Kami", href: "/about" },
    { label: "Blog", href: "/blog" },
  ],
  contact: {
    // TODO: ganti dengan email domain sendiri (bukan Gmail).
    email: "halo@domain-mydigipals.com",
    // TODO: format internasional tanpa "+", spasi, atau tanda "-". Contoh: 6281234567890
    whatsapp: "62XXXXXXXXXX",
    whatsappMessage:
      "Halo mydigipals, saya ingin konsultasi gratis tentang kebutuhan digital bisnis saya.",
    // Pesan tombol "Ceritakan Kendala": pengunjung tinggal melanjutkan kalimatnya.
    whatsappProblemMessage:
      "Halo mydigipals, hal yang paling bikin repot di usaha saya saat ini: ",
  },
  // TODO: pastikan link Instagram benar.
  socials: [{ label: "Instagram", href: "https://www.instagram.com/mydigipals" }],
} as const;

/** Link WhatsApp dengan pesan otomatis. Satu-satunya tempat URL WhatsApp dibuat. */
export function whatsappUrl(message: string = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
