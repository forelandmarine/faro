import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { SERVICES } from "@/content/services";

export const metadata: Metadata = {
  title: "Services | Faro Creative",
  description:
    "Faro Creative builds websites and brand systems. Strongest in marine and superyacht, wellness and studio, and editorial publication.",
  openGraph: {
    title: "Services | Faro Creative",
    description:
      "Faro Creative builds websites and brand systems. Strongest in marine and superyacht, wellness and studio, and editorial publication.",
    url: "/services",
  },
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <PageShell>
      <article className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <h1 className="type-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] mb-8 max-w-3xl">
          Websites and brand systems, built by the person who designed them.
        </h1>
        <p className="type-body max-w-2xl mb-20">
          Faro has the most experience in the sectors below, where the studio
          already knows the clients, the trade press and the terminology, and
          where it has launched projects. They are not the limit of what we
          take on, and we are glad to hear about work in any field.
        </p>

        <ul className="space-y-16">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group block">
                <div className="grid md:grid-cols-12 gap-6 md:gap-12 items-start">
                  <div className="md:col-span-3">
                    <p className="type-display text-3xl md:text-4xl text-accent group-hover:text-foreground transition-colors">
                      {s.shortName}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h2 className="type-heading-lg text-xl md:text-2xl mb-3">
                      {s.name}
                    </h2>
                    <p className="type-body text-base">{s.tagline}</p>
                    <span className="inline-block mt-5 text-accent text-xs font-semibold border-b border-accent/40 pb-0.5">
                      Read more
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </PageShell>
  );
}
