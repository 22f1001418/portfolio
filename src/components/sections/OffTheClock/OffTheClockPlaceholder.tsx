import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { ScrapbookMarquee } from "@/components/sections/OffTheClock/ScrapbookMarquee";

export function OffTheClockPlaceholder() {
  return (
    <section
      id="off-the-clock"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-f55 sm:px-8 md:px-16 md:py-f89"
    >
      <Reveal className="mb-f21 max-w-2xl md:mb-f34">
        <EditorialHeading>The scrapbook part.</EditorialHeading>
        <p className="mt-f21 font-serif text-lede text-ink-muted">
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
