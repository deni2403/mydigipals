import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  title: string;
  description?: string;
}

/** Judul utama (h1) untuk halaman dalam, dengan latar neon seperti hero homepage. */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b border-line bg-neon-hero py-8 sm:py-10 lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-neon-grid"
      />
      <div aria-hidden="true" className="neon-divider absolute inset-x-0 top-0" />
      <Container className="relative">
        <h1 className="max-w-2xl text-2xl font-bold tracking-tight text-balance text-ink sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-xl lg:mt-3 text-md lg:text-base text-pretty text-muted">{description}</p>
        )}
      </Container>
    </div>
  );
}
