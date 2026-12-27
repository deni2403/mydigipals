import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { site, whatsappUrl } from "@/lib/site";

const linkClass = "text-muted transition-colors hover:text-ink";

export function Footer() {
  return (
    <footer className="relative mt-auto bg-void">
      {/* Garis neon di atas footer, sepadan dengan garis di bawah header. */}
      <div aria-hidden="true" className="neon-divider absolute inset-x-0 top-0" />
      <Container className="grid gap-7 py-8 lg:py-10 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted">
            {site.description}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-ink">Jelajahi</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-ink">Hubungi Kami</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className={linkClass}>
                {site.contact.email}
              </a>
            </li>
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line py-5 text-center text-xs text-muted">
        &copy; {site.since} {site.name}. Hak cipta dilindungi.
      </div>
    </footer>
  );
}
