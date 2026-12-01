/**
 * Case study overviews. The deep brand and build detail lives in the study
 * documents under src/content/studies, which are the single source of truth for
 * palettes, type, measurements and architecture. Nothing here should restate a
 * figure that a study document already carries.
 */

export type CaseStudy = {
  slug: string;
  name: string;
  /**
   * A second spelling to declare in structured data. Set it where the brand
   * name carries a diacritic, so a search for the plain form still resolves
   * to the same entity.
   */
  alternateName?: string;
  url: string;
  category: string;
  vertical: "marine" | "wellness" | "editorial" | "craft";
  image: string;
  tagline: string;
  brief: string;
  problem: string;
  approach: string[];
  outcomes: string[];
  stack: string[];
  year: number;
  role: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "foreland-marine",
    name: "Foreland Marine",
    url: "https://forelandmarine.com",
    category: "Web, brand, development",
    vertical: "marine",
    image: "/portfolio/foreland.png",
    tagline:
      "Independent superyacht consultancy site, written and designed for owners and captains first.",
    brief:
      "Foreland Marine is an independent consultancy that runs refit projects and acts as owner's representative on new builds. The site needed to read as a colleague would write rather than as a brochure, and to say enough about the work to secure a meeting without setting out the whole method.",
    problem:
      "Yacht consultancies tend to look much alike online, with dark backgrounds, drone footage and superlatives. Foreland's strength is clear thinking, plainly written, and the site had to look and read the way the consultancy works.",
    approach: [
      "Reduced the homepage to one paragraph and a single contact line, with no carousel.",
      "Wrote the service pages in the cadence of a private memo rather than a sales deck, with plain language, real numbers and named clients where permitted.",
      "Built in Next.js with no marketing pixels, and set the typography in Nunito Sans at a light display weight.",
      "Built the editorial system that later became the foundation for The First Owner's Reference.",
    ],
    outcomes: [
      "Inbound enquiries shifted from agencies to direct owner contact.",
      "Enquiry quality rose, with longer briefs, named vessels and named yards.",
      "The site is now cited by other professionals in their own pitches.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Stripe", "Supabase", "Vercel"],
    year: 2026,
    role: "Design, development, copy direction",
  },
  {
    slug: "nimara-pilates",
    name: "Nimāra Pilates",
    alternateName: "Nimara Pilates",
    url: "https://nimarapilates.com",
    category: "Web, brand, print",
    vertical: "wellness",
    image: "/portfolio/nimara.png",
    tagline:
      "Brand identity, site and print for a reformer pilates studio in Santa Catalina, Palma de Mallorca.",
    brief:
      "Nimāra is a reformer pilates studio in Santa Catalina, which opened on 11 September 2026. The work ran from the name and the identity through to the site, the print artwork and the launch assets. It needed to feel calm and considered, and to sit at the upper end of the market without relying on the usual wellness imagery.",
    problem:
      "Many pilates studios look alike online, with terracotta palettes and stock photography. Nimāra needed to stand comfortably alongside hospitality and beauty brands, not only other studios.",
    approach: [
      "Reviewed more than forty studios across three cities before any design work, to identify the conventions the brand should avoid.",
      "Defined the typographic system before any layout work, so the brand reads first as letterforms and second as imagery.",
      "Directed photography towards editorial stillness rather than fitness energy.",
      "Structured the site to scale from one studio to three without a rebuild.",
      "Launched with four languages at full parity: English, Spanish, French and German, switched in place.",
      "Drew the print artwork off the same system: stationery, window vinyl, and the opening and discovery flyers.",
    ],
    outcomes: [
      "The brand is visually distinct from every other studio in the local market.",
      "The studio opened on 11 September 2026 with the timetable, retail and checkout running live on the site.",
      "The identity has not drifted since it was locked, because every permitted colourway exists as a finished file.",
      "The architecture is ready for a second and third location without redesign.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "GSAP", "Lenis", "Vercel"],
    year: 2026,
    role: "Brand identity, design, development, print artwork",
  },
  {
    slug: "first-owners-reference",
    name: "The First Owner's Reference",
    url: "https://firstownersreference.com",
    category: "Web, editorial",
    vertical: "editorial",
    image: "/portfolio/first-owners-reference.png",
    tagline:
      "Annual editorial publication for first-time superyacht buyers. Print and web, designed to read like a yachting field manual.",
    brief:
      "This is an editorial publication rather than a marketing site. The reader is a first-time superyacht owner treating the purchase as a private decision, and the site had to support long reading, citation and a print-quality edition in equal measure.",
    problem:
      "Most yachting media is written for the trade rather than the owner, and much of it reads like a sales catalogue. A first-time buyer can learn little from it about the decisions ahead. The Reference was conceived for that reader.",
    approach: [
      "Built the information architecture editorially, around chapters, glossary, calculators and search, with each chapter standing alone as a piece of writing.",
      "Tuned the typography for long reading on screen and on paper: a single column, a generous measure and proper footnotes.",
      "Added schema markup to every chapter so the content can be cited accurately by AI answer engines.",
      "Built a press pipeline that renders the book from the website itself, with no page layout application in the chain.",
      "Prepared an internationalisation plan covering French, Spanish, German, Italian, Chinese and Russian editions.",
    ],
    outcomes: [
      "Establishes an annual publication under Foreland Marine.",
      "Pre-launch interest from owners and brokers as a reference document.",
      "The architecture produces a print-ready PDF and the public web edition from one source, without dual maintenance.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Puppeteer",
      "Ghostscript",
      "Vercel",
    ],
    year: 2026,
    role: "Design, development, editorial systems",
  },
  {
    slug: "birdham-carpentry",
    name: "Birdham Carpentry & Building",
    url: "https://birdhamcarpentry.co.uk",
    category: "Naming, brand, web, product",
    vertical: "craft",
    image: "/portfolio/birdham.png",
    tagline:
      "Name, brand, website and a complete quoting and payments system for a new carpentry and building firm in the heart of Chichester Harbour.",
    brief:
      "Birdham Carpentry & Building is a new firm working across Chichester and the South Downs: listed and period building restoration, fine joinery, bespoke kitchens and general building. The commission covered everything a new trade business needs to open its doors: a name, a mark, a website, and the system behind it that runs quotes, jobs and invoices.",
    problem:
      "Most local trade websites are either a template with a phone number or a lead portal that passes the same enquiry to several builders. In an area with a great deal of listed and period property, few firms present their joinery well and none offered online quotes. The brief was for the firm to present itself with care from its first day of trading.",
    approach: [
      "Named the firm after its harbour village and drew the gull mark from the founder's own sketch, as one solid shape that embroiders cleanly and holds at favicon size.",
      "Set the identity in Spectral with a palette drawn from heritage paint colours, avoiding the trade's usual green and gold.",
      "Built a multi-step quote request priced against a maintained materials list, producing a branded PDF quote with a shareable client link and card deposit.",
      "Added an operations backend to the same site, covering enquiries, clients, quotes, jobs, calendar, invoicing and payments.",
    ],
    outcomes: [
      "Launched with a working pipeline from enquiry to payment: quote request, priced PDF, deposit link and invoice.",
      "The whole firm runs from one admin, with card deposits and payments live from day one.",
      "A one-person firm with a brand that sits comfortably alongside established heritage builders.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Stripe", "Vercel"],
    year: 2026,
    role: "Naming, brand identity, design, development",
  },
  {
    slug: "watermans",
    name: "Watermans",
    url: "https://www.watermansagency.com",
    category: "Brand, web, planning tool",
    vertical: "marine",
    image: "/portfolio/watermans.png",
    tagline:
      "Identity and website for a UK superyacht agency, set out as a pilot book with an arrival planner at its centre.",
    brief:
      "Watermans is the UK arrivals arm of Foreland Marine, a superyacht agency for London, the Solent and the south west. It books berths, arranges pilotage and bridge lifts, and clears yachts in and out with Border Force. The commission was the mark, the visual language and the website, written for a captain planning a UK visit from abroad.",
    problem:
      "A captain arriving somewhere unfamiliar needs to know where the yacht can lie, who takes the pilot, whether the bridge lifts, what has to be filed and by when, and what the call will cost. The answers exist, in port guides, tariffs and notices to mariners, but they are spread across a dozen publications. The brief was a site that brings them together for each port, with every figure sourced and dated.",
    approach: [
      "Took the mark from the International Code of Signals: flag H, I have a pilot on board, flown from a staff. Drawn in code for the site, and as outlined vectors in four options for print and the email signature.",
      "Named the colour tokens after the parts of a chart and kept blue for deadlines and links only, with hero photography run as a navy duotone.",
      "Set the whole site in one typeface, Archivo, using its width axis: wide for headings, as a transom is lettered, and narrow for labels, as a port notice is.",
      "Built an arrival planner that returns berths, notice deadlines and charges from the published tariffs, and put all nine ports on one pilot-book template.",
    ],
    outcomes: [
      "Live on watermansagency.com with nine port pages, the planner, published fees and a dated notices page.",
      "Every figure on the site sits in a source file with the date it was checked, so the annual tariff update is one file.",
      "Structured data, preview cards and answer-engine files were in place on the day the domain went live.",
      "The stacked lockup carries into the office email signature, on the same palette and type as the site.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Admiralty API", "Resend", "Vercel"],
    year: 2026,
    role: "Brand identity, design, development, content",
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
