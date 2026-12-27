import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  title: string;
  description?: string;
}

/** Judul utama (h1) untuk halaman dalam, dengan latar neon seperti hero homepage. */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b border-line bg-neon-hero py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-neon-grid"
      />
      <div aria-hidden="true" className="neon-divider absolute inset-x-0 top-0" />
      <Container className="relative">
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-balance text-ink sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-base text-muted sm:mt-4 sm:text-lg">{description}</p>
        )}
      </Container>
    </div>
  );
}
