import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { DevProcessJoke } from "@/components/sections/Lab/DevProcessJoke";
import { LabCarousel } from "@/components/sections/Lab/LabCarousel";
import { featuredLabs, labEntries } from "@/content/lab";

/** The latest labs in a row you can drag; every lab is on the works page. */
export function LabSection() {
  return (
    <section id="lab" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-f55 sm:px-8 md:px-16 md:py-f89">
      <Reveal className="mb-f13 grid grid-cols-1 gap-f13 lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:items-end lg:gap-f34">
        <EditorialHeading variant="sub">Where the unfinished curiosity lives.</EditorialHeading>
        <p className="font-serif text-lede text-ink-muted">
          Tiny labs and notes that help peers learn, build and teach.
        </p>
      </Reveal>

      <Reveal>
        <LabCarousel entries={featuredLabs} all={labEntries} />
      </Reveal>

      <Reveal className="mt-f34 max-w-xl">
        <DevProcessJoke />
      </Reveal>
    </section>
  );
}
