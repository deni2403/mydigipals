export interface Service {
  slug: string;
  title: string;
  summary: string;
  points: string[];
}

// TODO: sesuaikan daftar layanan dengan layanan mydigipals yang sebenarnya.
export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    summary:
      "Fast, responsive websites that make your business look great and easy to find.",
    points: [
      "Company profile and landing pages",
      "Mobile-first and SEO-ready",
      "Easy to update after launch",
    ],
  },
  {
    slug: "brand-design",
    title: "Brand & UI/UX Design",
    summary:
      "A friendly, consistent look for your brand, from logo to every screen.",
    points: [
      "Logo and visual identity",
      "Website and app interface design",
      "Social media and marketing templates",
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    summary:
      "Reach the right people online with campaigns that are simple to measure.",
    points: [
      "Search and social ads",
      "Campaign planning and reporting",
      "Google Business and local search setup",
    ],
  },
  {
    slug: "social-media",
    title: "Social Media Content",
    summary:
      "Regular, on-brand content so your audience keeps hearing from you.",
    points: [
      "Content calendar and copywriting",
      "Photo, graphic, and short video production",
      "Community management support",
    ],
  },
];
