import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface SectionProps {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Latar surface (sedikit lebih terang dari void) untuk memisahkan section. */
  tinted?: boolean;
  className?: string;
  /** Id untuk anchor link (mis. "#layanan"). */
  id?: string;
}

/** Section halaman dengan header opsional (eyebrow, judul, deskripsi). */
export function Section({
  children,
  eyebrow,
  title,
  description,
  tinted = false,
  className = "",
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 py-20 sm:scroll-mt-0 sm:py-28 ${tinted ? "border-y border-line bg-surface" : ""} ${className}`}
    >
      <Container>
        {(eyebrow || title || description) && (
          <div className="mb-12 max-w-4xl sm:mb-14">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {title && (
              <h2 className="text-2xl font-bold tracking-tight text-balance text-ink sm:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-3 text-base text-pretty text-muted sm:mt-4 sm:text-lg">{description}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
