import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { ENTITY_PARAGRAPH, FOUNDER, RELATED_SITES, SITE_URL } from "@/content/entity";

export const metadata: Metadata = {
  title: "About | Faro Creative",
  description:
    "Faro Creative is a founder-led design and development studio. Run by Jack from the United Kingdom and Mallorca.",
  openGraph: {
    title: "About | Faro Creative",
    description:
      "Faro Creative is a founder-led design and development studio. Run by Jack from the United Kingdom and Mallorca.",
    url: "/about",
  },
  alternates: { canonical: "/about" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jack",
  jobTitle: "Founder, designer and developer at Faro Creative",
  description:
    "Founder of Faro Creative. Also runs the superyacht consultancy Foreland Marine and edits The First Owner's Reference.",
  worksFor: {
    "@type": "Organization",
    name: "Faro Creative",
    url: SITE_URL,
  },
  url: SITE_URL + "/about",
  email: "mailto:hello@faro.is",
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: SITE_URL + "/about",
  name: "About Faro Creative",
  description: ENTITY_PARAGRAPH,
  mainEntity: { "@type": "Organization", name: "Faro Creative", url: SITE_URL },
  isPartOf: { "@type": "WebSite", name: "Faro Creative", url: SITE_URL },
};

export default function AboutPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <article className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <h1 className="type-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] mb-10">
          About Faro
        </h1>

        <p className="text-xl md:text-2xl text-foreground/85 leading-relaxed mb-16">
          {ENTITY_PARAGRAPH}
        </p>

        <Section title="Who runs Faro?">
          <p className="mb-4">
            {FOUNDER.name} is the founder, designer, and developer of Faro
            Creative. He also runs Foreland Marine, an independent superyacht
            consultancy, and edits The First Owner&apos;s Reference, an annual
            publication for first-time superyacht buyers.
          </p>
          <p>
            Running a consultancy alongside the studio shapes how Faro works.
            A website for a working business is treated as part of its
            operations, to be maintained for years, and clients are given
            plain explanations and straightforward advice.
          </p>
        </Section>

        <Section title="How does Faro work?">
          <p className="mb-4">
            Faro takes three to four projects at a time. The founder attends
            every call and design review and writes the front-end code, so
            there is no account manager between the client and the work.
          </p>
          <p>
            Most projects run for six to twelve weeks. Sites are built with
            Next.js, TypeScript and Tailwind, which are well supported and
            straightforward to maintain over several years. Hosting is on
            Vercel, and analytics use Plausible or Fathom rather than Google
            Analytics.
          </p>
        </Section>

        <Section title="Where is Faro?">
          <p>
            The studio operates between the United Kingdom and Mallorca. Most
            client work is done remotely, with on-site visits where the project
            warrants it.
          </p>
        </Section>

        <Section title="Related properties">
          <ul className="space-y-4 not-prose">
            {RELATED_SITES.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline gap-3"
                >
                  <span className="type-heading-lg text-xl group-hover:text-accent transition-colors">
                    {s.name}
                  </span>
                  <span className="text-foreground/60 text-sm flex-1">
                    {s.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <div className="mt-20 pt-12 border-t border-foreground/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-foreground/70">
            A full brief or an early idea are equally welcome.
          </p>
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

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-14">
      <h2 className="type-heading-lg text-xl md:text-2xl mb-5 text-foreground">
        {title}
      </h2>
      <div className="text-foreground/85 text-base md:text-lg leading-relaxed">
        {children}
      </div>
    </section>
  );
}
