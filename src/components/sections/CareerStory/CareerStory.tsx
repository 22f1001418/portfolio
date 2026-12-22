"use client";

import { useRef } from "react";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { TimelineChapter } from "@/components/primitives/TimelineChapter";
import { ScoreProgressMarker } from "@/components/sections/CareerStory/ScoreProgressMarker";
import { experience } from "@/content/experience";

export function CareerStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="story"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-f55 sm:px-8 md:px-16 md:py-f89"
    >
      <Reveal className="mb-f34 max-w-2xl md:mb-f55">
        <EditorialHeading>The story so far.</EditorialHeading>
      </Reveal>

      <div ref={containerRef} className="relative">
        <ScoreProgressMarker containerRef={containerRef} />
        <div className="space-y-f21 md:space-y-f34">
          {experience.map((role, i) => (
            <Reveal key={role.id} delay={i * 0.05}>
              <TimelineChapter role={role} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
