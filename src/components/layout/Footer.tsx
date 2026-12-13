import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

const linkClass = "text-ivory/70 transition-colors hover:text-ivory";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-ivory/10 bg-navy">
      <Container className="grid gap-10 py-12 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-ivory/70">
            {site.description}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-ivory">Explore</h2>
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
          <h2 className="text-sm font-semibold text-ivory">Get in touch</h2>
          <ul className="mt-3 space-y-2 text-sm">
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

      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/60">
        &copy; {site.since} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
