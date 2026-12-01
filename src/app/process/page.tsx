import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Process | Faro Creative",
  description:
    "How Faro Creative runs a project, from kickoff to launch. Five steps: Listen, Design, Build, Launch, Grow.",
  openGraph: {
    title: "Process | Faro Creative",
    description:
      "How Faro Creative runs a project, from kickoff to launch. Five steps: Listen, Design, Build, Launch, Grow.",
    url: "/process",
  },
  alternates: { canonical: "/process" },
};

const STEPS = [
  {
    name: "Listen",
    duration: "Week one",
    summary: "We start by agreeing what the site has to do.",
    detail:
      "The first step is a working session, in person or by video, of ninety minutes to two hours. It turns on one question: what should this site do for the business that is difficult to do without it? The session produces a one-page brief, a measurable success criterion, and a flat fee.",
  },
  {
    name: "Design",
    duration: "Weeks two to four",
    summary: "The design is agreed before any production code is written.",
    detail:
      "Faro designs in a working file rather than in slides. Typography, layout, photographic direction and the tone of the copy are settled before production code begins. We present one considered direction rather than several alternatives, and revisions are made in the file and discussed with you as they go.",
  },
  {
    name: "Build",
    duration: "Weeks four to eight",
    summary: "The site is built for speed and reliability.",
    detail:
      "Front-end development is in Next.js with TypeScript and Tailwind. Every page is built to a Lighthouse score of 95 or above, and animation is written for the project. Marketing pixels, Google Tag Manager and other third-party scripts are left out unless the project requires them.",
  },
  {
    name: "Launch",
    duration: "Week before launch",
    summary: "Hosting, domain and analytics are set up for you.",
    detail:
      "Faro handles deployment to Vercel, the domain, transactional email and analytics, which use Plausible or Fathom rather than Google Analytics. Forty-eight hours before launch we review the sitemap, robots file, structured data, preview cards and redirects.",
  },
  {
    name: "Grow",
    duration: "After launch",
    summary: "Work continues after launch.",
    detail:
      "Faro holds a quarterly review with every client to go through the figures and any questions. Further changes are made on a small fixed retainer or as separately scoped pieces of work. We do not sell blocks of maintenance hours that lapse if unused.",
  },
];

const processJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How Faro Creative runs a project",
  description: "Five stages, from the first working session to support after launch.",
  step: STEPS.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.name,
    text: s.summary,
  })),
};

export default function ProcessPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(processJsonLd) }}
      />
      <article className="max-w-4xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <h1 className="type-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] mb-8">
          How a project runs
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed mb-20 max-w-2xl">
          Every Faro project follows the same five stages. Each stage ends
          with something you can approve, the fee is agreed at the start, and
          you deal with the same person throughout.
        </p>

        <ol className="space-y-16">
          {STEPS.map((step) => (
            <li key={step.name} className="grid md:grid-cols-12 gap-6">
              <div className="md:col-span-3">
                <h2 className="type-display text-3xl md:text-4xl text-foreground">
                  {step.name}
                </h2>
                <p className="text-foreground/60 text-sm mt-3">
                  {step.duration}
                </p>
              </div>
              <div className="md:col-span-9">
                <p className="text-foreground type-heading-sm text-xl mb-4">
                  {step.summary}
                </p>
                <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-24 pt-12 border-t border-foreground/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-foreground/70">If you have a project in mind, we would be glad to hear about it.</p>
          <Link
            href="/contact"
            className="bg-accent text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-accent-light transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
