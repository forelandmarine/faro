import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { CASE_STUDIES } from "@/content/work";

export const metadata: Metadata = {
  title: "Work | Faro Creative",
  description:
    "Selected work from Faro Creative: superyacht consultancy, wellness studio, editorial publication, carpentry and building firm, superyacht agency.",
  openGraph: {
    title: "Work | Faro Creative",
    description:
      "Selected work from Faro Creative: superyacht consultancy, wellness studio, editorial publication, carpentry and building firm, superyacht agency.",
    url: "/work",
  },
  alternates: { canonical: "/work" },
};

export default function WorkIndexPage() {
  return (
    <PageShell>
      <article className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <h1 className="type-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] mb-8 max-w-3xl">
          Work
        </h1>
        <p className="type-body max-w-2xl mb-20">
          Faro takes on a small number of projects each year, and each one is
          built by the person who designed it. Every project the studio has
          launched is listed below.
        </p>

        <ul className="space-y-20 md:space-y-28">
          {CASE_STUDIES.map((cs) => (
            <li key={cs.slug} className="group">
              <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
                <Link
                  href={`/work/${cs.slug}`}
                  className="md:col-span-7 relative aspect-[4/3] overflow-hidden rounded-xl border-4 border-[#1A3640]"
                  tabIndex={-1}
                  aria-hidden
                >
                  <Image
                    src={cs.image}
                    alt=""
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="md:col-span-5">
                  <h2 className="type-heading-lg text-2xl md:text-3xl mb-2">
                    <Link
                      href={`/work/${cs.slug}`}
                      className="hover:text-accent transition-colors"
                    >
                      {cs.name}
                    </Link>
                  </h2>
                  <p className="text-sm text-foreground/60 mb-4">{cs.category}</p>
                  <p className="type-body text-base">{cs.tagline}</p>

                  {/* Two ways in: the narrative, or the measured briefing. */}
                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      href={`/work/${cs.slug}`}
                      className="self-start text-accent text-xs font-semibold border-b border-accent/40 pb-0.5 hover:border-accent transition-colors"
                    >
                      Read the case study
                    </Link>
                    <Link
                      href={`/work/${cs.slug}/study`}
                      className="self-start text-foreground/60 text-xs font-semibold border-b border-foreground/20 pb-0.5 hover:text-accent hover:border-accent transition-colors"
                    >
                      Design and build notes
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </article>
    </PageShell>
  );
}
