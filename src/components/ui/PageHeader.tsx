import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  title: string;
  description?: string;
}

/** Judul utama (h1) untuk halaman dalam. */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="border-b border-line bg-gradient-to-b from-brand-50 to-white py-14 sm:py-20">
      <Container>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
        )}
      </Container>
    </div>
  );
}
