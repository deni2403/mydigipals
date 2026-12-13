import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface SectionProps {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Beri latar abu-ungu lembut untuk memisahkan section. */
  tinted?: boolean;
  className?: string;
  /** Override warna/gaya eyebrow. Default: ungu brand. */
  eyebrowClassName?: string;
}

/** Section halaman dengan header opsional (eyebrow, judul, deskripsi). */
export function Section({
  children,
  eyebrow,
  title,
  description,
  tinted = false,
  className = "",
  eyebrowClassName = "text-brand-600",
}: SectionProps) {
  return (
    <section className={`py-16 sm:py-20 ${tinted ? "bg-surface" : ""} ${className}`}>
      <Container>
        {(eyebrow || title || description) && (
          <div className="mb-10 max-w-2xl">
            {eyebrow && (
              <p
                className={`mb-2 text-sm font-semibold uppercase tracking-wider ${eyebrowClassName}`}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-3 text-lg text-muted">{description}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
