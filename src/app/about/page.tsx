import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { team } from "@/content/team";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "Meet the team behind mydigipals and learn what we believe in: going digital together, step by step.",
  path: "/about",
});

// TODO: ganti dengan visi, misi, dan nilai mydigipals yang sebenarnya.
const values = [
  {
    title: "Friendly, not fancy",
    text: "We explain things in plain language and never hide behind jargon.",
  },
  {
    title: "Built to last",
    text: "Fast, simple, and easy to maintain, so your site keeps working for you.",
  },
  {
    title: "Better together",
    text: "We treat every client as a pal and every project as a shared win.",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About us"
        description={`${site.name} is a small digital team that helps businesses go online with confidence.`}
      />

      <Section eyebrow="Who we are" title="Your digital pals">
        <div className="max-w-3xl space-y-4 text-lg text-muted">
          <p>
            Going digital can feel overwhelming. {site.name} was started to make
            it friendlier: one team that can build your website, shape your
            brand, and run your campaigns.
          </p>
          <p>
            We work closely with every client, keep things transparent, and
            focus on results you can actually see.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Card>
            <h3 className="text-lg font-semibold text-ink">Vision</h3>
            <p className="mt-2 text-muted">
              A digital world where every business, big or small, has a place
              it can be proud of.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-ink">Mission</h3>
            <p className="mt-2 text-muted">
              Make going digital simple, affordable, and enjoyable through
              honest advice and well-crafted work.
            </p>
          </Card>
        </div>
      </Section>

      <Section tinted eyebrow="What we believe" title="Our values">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((value) => (
            <Card key={value.title}>
              <h3 className="text-lg font-semibold text-ink">{value.title}</h3>
              <p className="mt-2 text-sm text-muted">{value.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="The team" title="Meet the pals">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <li key={member.name}>
              <Card className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-neon/40 bg-neon/10 text-lg font-bold text-neon"
                >
                  {initials(member.name)}
                </span>
                <div>
                  <p className="font-semibold text-ink">{member.name}</p>
                  <p className="text-sm text-muted">{member.role}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
