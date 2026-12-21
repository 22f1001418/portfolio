import dynamic from "next/dynamic";
import { AnimatedIcon, type IconName } from "@/components/icons/AnimatedIcon";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { HiddenEighteen } from "@/components/sections/SportsAnalytics/HiddenEighteen";

// Code-split — this is well below the fold and has no bearing on LCP.
const WagonWheel = dynamic(
  () => import("@/components/sections/SportsAnalytics/WagonWheel").then((mod) => mod.WagonWheel),
  { loading: () => <div className="min-h-[420px] w-full" /> },
);

/** Where the cricket interest is pointed: the kinds of questions sports analytics answers. */
const FOCUS: { icon: IconName; label: string }[] = [
  { icon: "trending-up", label: "Player performance" },
  { icon: "users", label: "Match-ups" },
  { icon: "chart-line", label: "Win probability" },
];

/** Cricket, read like an analyst: the intent up top, one analysis panel, and the joke kept as a footnote. */
export function SportsAnalytics() {
  return (
    <section id="cricket" className="scroll-mt-24 px-3 py-f34 sm:px-5 md:px-8">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] bg-ink text-paper md:rounded-[34px]">
      {/* Floodlight from the top corner. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_100%_0%,rgba(31,111,229,0.22),transparent_70%)]"
      />
      <HiddenEighteen />

      <div className="relative px-5 py-f34 sm:px-8 md:px-10 md:py-f55 lg:px-16">
        <div className="mb-f34 grid grid-cols-1 gap-f21 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <Reveal>
            <EditorialHeading className="text-paper md:text-[clamp(2.5rem,3.9vw,3rem)]">
              Data is fun.
              <br />
              <span className="text-energy">Cricket makes it personal.</span>
            </EditorialHeading>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="font-serif text-lg leading-normal text-paper/85">
              Machine learning is my playground, and sports analytics is where I&apos;m headed to
              leave my mark — cricket is where a long-standing obsession and a data career finally
              start pointing the same direction.
            </p>
            <ul className="mt-f13 flex flex-wrap gap-2" aria-label="Where it's headed">
              {FOCUS.map((f) => (
                <li
                  key={f.label}
                  className="inline-flex items-center gap-2 rounded-full bg-paper/[0.06] py-1.5 pr-3.5 pl-2.5 font-body text-sm text-paper/85 ring-1 ring-paper/12"
                >
                  <span className="text-energy">
                    <AnimatedIcon icon={f.icon} size={15} />
                  </span>
                  {f.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <WagonWheel />
        </Reveal>

        {/* The self-aware beat, kept small. */}
        <Reveal delay={0.12} className="mt-f34 flex max-w-2xl flex-col gap-1.5 pr-20">
          <p className="font-body text-[15px] leading-relaxed text-paper/60">
            I have two kinds of opinions about cricket: data-backed opinions, and opinions for which
            I am currently looking for supporting data.
          </p>
          <p className="font-mono text-meta text-paper/55">
            confirmation_bias.py is still in development
          </p>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
