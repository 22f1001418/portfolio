import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { ScrapbookMarquee } from "@/components/sections/OffTheClock/ScrapbookMarquee";

export function OffTheClockPlaceholder() {
  return (
    <section
      id="off-the-clock"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 md:px-16 md:py-28"
    >
      <Reveal className="mb-6 max-w-2xl md:mb-8">
        <EditorialHeading>The scrapbook part.</EditorialHeading>
        <p className="mt-5 font-body text-base leading-relaxed sm:text-lg text-ink-muted">
          Cricket, whatever else I&apos;m playing, travel, and things currently being learned —
          less organized than the rest of this page, on purpose.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <ScrapbookMarquee />
      </Reveal>
    </section>
  );
}
