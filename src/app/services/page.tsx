import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Website development, brand and UI/UX design, digital marketing, and social media content for growing businesses.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        description="Practical digital services for businesses that want to grow online, without the jargon."
      />
      <Container className="py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.slug} className="p-8">
              <h2 className="text-2xl font-semibold text-ink">
                {service.title}
              </h2>
              <p className="mt-3 text-muted">{service.summary}</p>
              {service.points?.length ? (
                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="text-neon-cyan">
                        &#10003;
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Card>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-line bg-surface px-6 py-10 text-center">
          <h2 className="text-2xl font-bold text-ink">
            Not sure what you need?
          </h2>
          <p className="mt-2 text-muted">
            Tell us about your goals and we&apos;ll suggest where to start.
          </p>
          <div className="mt-6">
            <Button href={`mailto:${site.contact.email}`}>Talk to us</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
