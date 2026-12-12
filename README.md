# mydigipals

Website company profile **mydigipals** — _go digital with your pals_.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · MDX · di-deploy ke Cloudflare Workers.

Halaman: Home (`/`), Services (`/services`), Portfolio (`/portfolio`, `/portfolio/[slug]`), About us (`/about`), Blog (`/blog`, `/blog/[slug]`).

## Menjalankan di lokal

Butuh Node.js 20.9+ (project ini dites di Node 26).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Build produksi Next.js (sekaligus type-check) |
| `npm run lint` | ESLint |
| `npm run preview` | Build untuk Cloudflare + jalankan di runtime Workers lokal (`http://localhost:8787`) |
| `npm run deploy` | Build untuk Cloudflare + deploy ke Cloudflare Workers |

## Struktur project

```
src/
├── app/              # routing & halaman, sitemap.ts, robots.ts, icon.svg
├── components/       # ui/ (Button, Card, ...), layout/ (Header, Footer), content/, mdx/
├── content/
│   ├── services.ts   # data layanan
│   ├── team.ts       # data tim (halaman About)
│   ├── portfolio/    # 1 file .mdx per proyek
│   └── blog/         # 1 file .mdx per artikel
├── lib/
│   ├── site.ts       # nama, deskripsi, navigasi, kontak, sosial media
│   ├── seo.ts        # helper metadata per halaman
│   └── content.ts    # baca & validasi konten MDX
└── mdx-components.tsx
public/images/
├── portfolio/<slug>/ # gambar per proyek
└── blog/<slug>/      # gambar per artikel
```

## Mengubah info bisnis

- Nama, deskripsi, menu, email, dan sosial media: [src/lib/site.ts](src/lib/site.ts)
- Daftar layanan: [src/content/services.ts](src/content/services.ts)
- Anggota tim: [src/content/team.ts](src/content/team.ts)
- Warna brand: blok `@theme` di [src/app/globals.css](src/app/globals.css)

> Email, sosial media, tim, layanan, dan teks halaman About saat ini masih **placeholder** (ditandai `TODO`). Ganti dengan data asli sebelum rilis.

## Menambah konten Portfolio / Blog

1. Buat file `src/content/portfolio/<slug>.mdx` atau `src/content/blog/<slug>.mdx`. Nama file = slug di URL.
2. Isi frontmatter di baris paling atas:

   ```mdx
   ---
   title: "Judul"
   date: "2026-11-02"          # wajib pakai tanda kutip, format YYYY-MM-DD
   summary: "Ringkasan satu kalimat."
   cover: "/images/blog/<slug>/cover.png"
   coverAlt: "Deskripsi gambar cover"
   author: "Nama"              # blog, opsional
   category: "Website Development"  # portfolio, wajib
   client: "Nama Klien"        # portfolio, opsional
   ---

   Isi artikel dalam Markdown...
   ```

3. Simpan gambar di `public/images/portfolio/<slug>/` atau `public/images/blog/<slug>/` (disimpan di repo, tanpa storage eksternal).
4. Pakai gambar di isi dengan `![deskripsi](/images/blog/<slug>/foto.png)`. Komponen `<Callout title="Tip">...</Callout>` tersedia tanpa import.

Halaman list, detail, dan sitemap otomatis ikut. Jika ada field frontmatter yang kurang, `npm run build` gagal dengan pesan yang menyebut file dan field-nya.

Catatan gambar:

- Gambar yang ada sekarang adalah **placeholder SVG**. Untuk preview di sosial media (Open Graph) pakai PNG/JPG/WebP sebagai `cover`, karena banyak platform tidak menampilkan SVG.
- Rasio cover yang dipakai tampilan adalah 1200×630. Gambar di dalam isi artikel mengikuti rasio aslinya.
- Gambar disajikan apa adanya dari `/public` (`images.unoptimized`), jadi kompres dulu sebelum di-commit.

## Deploy ke Cloudflare Workers

Memakai [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare) dan Wrangler. Konfigurasi ada di `wrangler.jsonc` dan `open-next.config.ts`.

1. Login sekali: `npx wrangler login`
2. Isi URL situs agar canonical, sitemap, dan Open Graph benar. Variabel ini dibaca **saat build**:

   ```bash
   # bash
   NEXT_PUBLIC_SITE_URL=https://domain-anda.com npm run deploy
   ```

   ```powershell
   # PowerShell
   $env:NEXT_PUBLIC_SITE_URL = "https://domain-anda.com"; npm run deploy
   ```

   Jika belum ada domain, pakai URL `*.workers.dev` dari hasil deploy pertama, lalu deploy ulang.
3. Coba dulu di lokal dengan `npm run preview`.

Catatan teknis:

- Situs ini **murni statis**: semua halaman di-prerender saat build dan disajikan dari Workers static assets (tidak perlu R2/KV). `generateStaticParams` + `dynamicParams = false` membuat slug yang tidak ada langsung 404.
- `cacheComponents` dan `partialPrefetching` (default `create-next-app`) sengaja **dimatikan** karena OpenNext belum mendukung Cache Components penuh di Cloudflare.
- Jika nanti butuh ISR / revalidate, ganti incremental cache di `open-next.config.ts` ke R2 (lihat [dokumentasi caching OpenNext](https://opennext.js.org/cloudflare/caching)).
- OpenNext menampilkan peringatan bahwa Windows tidak sepenuhnya didukung dan menyarankan WSL. Build dan preview di Windows sudah dicoba dan berjalan, tapi untuk CI/deploy rutin sebaiknya pakai Linux/WSL.
