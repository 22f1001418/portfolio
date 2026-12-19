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
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 md:px-16 md:py-28"
    >
      <Reveal className="mx-auto mb-12 max-w-2xl md:mb-16 md:text-center">
        <EditorialHeading>The story so far.</EditorialHeading>
      </Reveal>

      <div ref={containerRef} className="relative">
        <ScoreProgressMarker containerRef={containerRef} />
        <div className="space-y-6 py-2 md:space-y-4">
          {experience.map((role, i) => (
            <Reveal key={role.id} delay={i * 0.05}>
              <TimelineChapter
                role={role}
                side={i % 2 === 0 ? "left" : "right"}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
