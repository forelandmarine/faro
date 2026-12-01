export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  forWhom: string;
  notForWhom: string;
  whatsIncluded: string[];
  costRange: string;
  timeline: string;
  faqs: { q: string; a: string }[];
  caseStudySlugs: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "marine",
    name: "Marine and superyacht",
    shortName: "Marine",
    tagline:
      "Websites for superyacht consultancies, brokers, refit yards, and editorial properties in the marine sector.",
    forWhom:
      "Faro is best suited to independent consultancies, owner's representatives, specialist brokers, refit yards and marine publishers who want their website to reflect the standard of their work.",
    notForWhom:
      "It is less suited to volume charter operators, comparison portals and listing aggregators.",
    whatsIncluded: [
      "Strategy and copy direction, worked through with the founder",
      "Brand identity, typography system, photography art direction",
      "Site design and front-end engineering on Next.js or equivalent",
      "Editorial system if long-form content is part of the property",
      "Hosting on Vercel, custom domains, transactional email",
      "Plausible or Fathom analytics in place of Google Analytics",
    ],
    costRange:
      "Marine projects typically run from £18,000 for a focused brochure site to £55,000 for a full editorial property with multilingual structure.",
    timeline:
      "Six to twelve weeks from the first session to launch, depending on scope. Faro takes one marine project per quarter.",
    faqs: [
      {
        q: "What does Faro build for marine clients?",
        a: "Websites and brand identities for superyacht consultancies, brokers, refit yards and marine publishers.",
      },
      {
        q: "How much does a marine website project cost?",
        a: "Marine projects typically run from £18,000 to £55,000 depending on scope. The lower end is a focused brochure site for a consultancy. The upper end is a multilingual editorial property.",
      },
      {
        q: "How long does a marine project take?",
        a: "Six to twelve weeks from the first session to launch. Faro takes one marine project per quarter so that the founder can carry out the work personally.",
      },
      {
        q: "Who is Faro for in the marine sector?",
        a: "Independent consultancies, owner's representatives, specialist brokers, refit yards and marine publishers.",
      },
      {
        q: "Does Faro understand the marine industry?",
        a: "Yes. The studio is run by Jack, who also runs Foreland Marine, an independent superyacht consultancy, and The First Owner's Reference, an editorial publication for first-time superyacht buyers.",
      },
    ],
    caseStudySlugs: ["foreland-marine", "first-owners-reference"],
  },
  {
    slug: "wellness",
    name: "Wellness and studio",
    shortName: "Wellness",
    tagline:
      "Brand identity and websites for pilates, yoga and wellness studios that want to stand apart from the rest of the category.",
    forWhom:
      "Faro is best suited to independent pilates and yoga studios, founder-led wellness brands and small hospitality groups with a wellness offering, particularly where the studio plans to grow to two or three locations.",
    notForWhom:
      "It is less suited to franchise gym chains, fitness apps and marketplace platforms.",
    whatsIncluded: [
      "Brand identity from naming through to typographic system and asset pack",
      "Photography art direction and shoot supervision",
      "Site design and engineering on Next.js with Sanity or similar",
      "Booking integration with Mindbody, Walla or Glofox, built into the site rather than framed",
      "Multi-location architecture from the start",
      "Plausible or Fathom analytics",
    ],
    costRange:
      "Wellness projects typically run from £15,000 for a single-studio launch to £40,000 for a multi-location brand build.",
    timeline:
      "Six to ten weeks from the first session to launch. Faro takes one wellness project per quarter.",
    faqs: [
      {
        q: "What does Faro build for wellness studios?",
        a: "Brand identity and websites for pilates, yoga and wellness studios. The work covers naming, the typographic system, photographic direction and a site with booking built in.",
      },
      {
        q: "How much does a wellness studio website cost?",
        a: "Wellness projects typically run from £15,000 to £40,000 depending on scope. A single studio launch sits at the lower end. A multi-location brand build sits at the upper end.",
      },
      {
        q: "How long does a wellness project take?",
        a: "Six to ten weeks from the first session to launch. Faro works on one wellness project at a time.",
      },
      {
        q: "Who is Faro for in the wellness sector?",
        a: "Independent pilates and yoga studios, founder-led wellness brands and small hospitality groups with a wellness offering, particularly where the studio plans to grow.",
      },
    ],
    caseStudySlugs: ["nimara-pilates"],
  },
  {
    slug: "editorial",
    name: "Editorial publication",
    shortName: "Editorial",
    tagline:
      "Editorial websites for independent publishers, built for long reading, print-quality download and accurate citation by search and AI tools.",
    forWhom:
      "Faro is best suited to independent publishers, specialist consultancies launching annual reference titles, and businesses with more to say than a blog can hold.",
    notForWhom:
      "It is less suited to high-frequency news sites, advertising-funded content sites and social-first newsletters.",
    whatsIncluded: [
      "Editorial information architecture: chapters, glossary, calculators, search",
      "Typography tuned for long-form reading on screen and in print",
      "MDX or headless CMS pipeline so writers can publish directly",
      "Structured data on every chapter so search and AI tools cite it accurately",
      "Internationalisation scaffolding if multilingual is in scope",
      "Print-ready PDF export from the same source content",
    ],
    costRange:
      "Editorial projects typically run from £25,000 for a focused single-edition site to £75,000 for a multilingual property with print export and a multi-edition archive.",
    timeline:
      "Eight to sixteen weeks from the first session to launch, depending on the number of chapters and languages.",
    faqs: [
      {
        q: "What does Faro build for editorial publishers?",
        a: "Websites designed for reading, with chapter structure, long-form typography, structured data for accurate citation and a print-ready export. The same source content serves both screen and print.",
      },
      {
        q: "How much does an editorial publication site cost?",
        a: "Editorial projects typically run from £25,000 to £75,000 depending on scope. Multilingual and print-ready output sit at the upper end.",
      },
      {
        q: "How long does an editorial project take?",
        a: "Eight to sixteen weeks from the first session to launch, depending on the number of chapters and languages.",
      },
      {
        q: "Who is Faro for in editorial?",
        a: "Faro is best suited to independent publishers, specialist consultancies launching annual reference titles, and businesses with more to say than a blog can hold.",
      },
    ],
    caseStudySlugs: ["first-owners-reference"],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
