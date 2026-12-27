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
      className={`scroll-mt-16 py-12 sm:py-14 lg:scroll-mt-0 lg:py-20 ${tinted ? "border-y border-line bg-surface" : ""} ${className}`}
    >
      <Container>
        {(eyebrow || title || description) && (
          <div className="mb-6 max-w-3xl sm:mb-8 lg:mb-10">
            {eyebrow && <p className="eyebrow mb-2 lg:mb-3">{eyebrow}</p>}
            {title && (
              <h2 className="text-xl font-bold tracking-tight text-balance text-ink sm:text-2xl lg:text-3xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-2 max-w-2xl lg:mt-3 text-md lg:text-base text-pretty text-muted">{description}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
