import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-16 text-center lg:py-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-balance text-ink lg:text-3xl">
        Halaman ini tidak ditemukan
      </h1>
      <p className="mt-2 max-w-md text-md text-pretty text-muted lg:mt-3 lg:text-base">
        Mungkin alamatnya salah ketik, atau halamannya sudah dipindahkan. Yuk, kembali
        ke beranda.
      </p>
      <Button href="/" className="mt-6 lg:mt-8">
        Kembali ke Beranda
      </Button>
    </Container>
  );
}
