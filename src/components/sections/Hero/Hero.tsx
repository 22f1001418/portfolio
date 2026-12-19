import dynamic from "next/dynamic";
import { CricketDoodles } from "@/components/primitives/CricketDoodles";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { RotatingWord } from "@/components/sections/Hero/RotatingWord";
import { site } from "@/content/site";

// Code-split out of the critical bundle — it's a decorative, interactive widget with no bearing on the…
const IdentityBoard = dynamic(
  () => import("@/components/sections/Hero/IdentityBoard").then((mod) => mod.IdentityBoard),
  { loading: () => <div className="mx-auto aspect-[5/4] w-full max-w-[380px] sm:max-w-[440px] lg:aspect-square" /> },
);

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate mx-auto flex min-h-[100svh] max-w-[1200px] scroll-mt-24 flex-col justify-center px-5 pt-28 pb-12 sm:px-8 md:px-16 lg:min-h-[min(100svh,860px)] lg:pt-24"
    >
      <CricketDoodles />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-4">
        <div className="min-w-0">
          <EditorialHeading as="h1" variant="hero" className="mb-6">
            I turn curiosity
            <br />
            into <span className="marker">data stories.</span>
          </EditorialHeading>

          <p className="mb-5 max-w-lg font-body text-base leading-relaxed text-ink-muted sm:text-lg">
            Data Scientist. Teaching Assistant. Cricket obsessive. Currently figuring out how far
            numbers can take me.
          </p>
          <p className="mb-8 flex flex-wrap items-center gap-x-2 font-mono text-xs tracking-widest text-ink-muted uppercase sm:text-sm">
            Right now:
            <span className="font-bold text-ink">
              <RotatingWord words={site.rotatingWords} />
            </span>
          </p>

          <IconHoverGroup
            as="a"
            href="#work"
            className="inline-flex max-w-full items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-mono text-xs tracking-widest text-paper uppercase shadow-[4px_4px_0_0_var(--color-energy)] transition-all hover:-translate-y-0.5 hover:bg-pitch hover:shadow-[6px_6px_0_0_var(--color-energy)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pitch sm:px-8 sm:text-sm"
          >
            See what I&apos;ve been building
            <AnimatedIcon icon="arrow-right" size={18} playOnView={false} />
          </IconHoverGroup>
        </div>

        <IdentityBoard />
      </div>
    </section>
  );
}
