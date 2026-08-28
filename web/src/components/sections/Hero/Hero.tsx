import dynamic from "next/dynamic";
import { CricketDoodles } from "@/components/primitives/CricketDoodles";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { RotatingWord } from "@/components/sections/Hero/RotatingWord";
import { site } from "@/content/site";

// Code-split out of the critical bundle — it's a decorative, interactive
// widget with no bearing on the Hero's LCP text, so it shouldn't compete for
// hydration time with it.
const JerseyBack = dynamic(
  () => import("@/components/sections/Hero/JerseyBack").then((mod) => mod.JerseyBack),
  { loading: () => <div className="h-[320px] w-full md:h-[420px]" /> },
);

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate mx-auto flex min-h-[90vh] max-w-[1200px] scroll-mt-24 flex-col justify-center px-6 pt-28 pb-16 md:px-16"
    >
      <CricketDoodles />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div>
          <span className="sticker mb-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-energy px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.18em] text-ink uppercase shadow-[3px_3px_0_0_var(--color-ink)]">
            🏏 Now batting
          </span>
          <SectionLabel>Authored by Kshitij Maheshwari</SectionLabel>
          <EditorialHeading as="h1" variant="hero" className="mb-6">
            I turn curiosity
            <br />
            into <span className="marker">data stories.</span>
          </EditorialHeading>
          <p className="mb-4 max-w-lg font-body text-lg leading-relaxed text-ink-muted">
            Data Scientist. Teaching Assistant. Cricket obsessive. Currently figuring out how far
            numbers can take me.
          </p>
          <p className="mb-8 font-mono text-sm tracking-widest text-ink uppercase">
            Right now: <RotatingWord words={site.rotatingWords} />
          </p>
          <a
            href="#work"
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-3 font-mono text-sm tracking-widest text-paper uppercase shadow-[4px_4px_0_0_var(--color-energy)] transition-all hover:-translate-y-0.5 hover:bg-data hover:shadow-[6px_6px_0_0_var(--color-sunset)]"
          >
            See what I&apos;ve been building
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        <JerseyBack />
      </div>
    </section>
  );
}
