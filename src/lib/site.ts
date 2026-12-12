/**
 * Konfigurasi global situs. Ubah informasi bisnis di satu tempat ini.
 */
export const site = {
  name: "mydigipals",
  description: "go digital with your pals",
  // Isi NEXT_PUBLIC_SITE_URL saat build agar canonical, sitemap, dan OG URL benar.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Tahun berdiri, dipakai di copyright footer.
  since: 2026,
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About us", href: "/about" },
    { label: "Blog", href: "/blog" },
  ],
  // TODO: ganti dengan kontak dan akun sosial media mydigipals yang asli.
  contact: {
    email: "mydigipals@gmail.com",
  },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/mydigipals" },
  ],
} as const;
