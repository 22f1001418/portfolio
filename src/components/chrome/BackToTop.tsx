"use client";

import { useGlideTo } from "@/components/chrome/SmoothScroll";
import { IconHoverGroup, AnimatedIcon } from "@/components/icons/AnimatedIcon";

export function BackToTop() {
  const glideTo = useGlideTo();
  return (
    <IconHoverGroup
      as="a"
      href="#hero"
      onClick={(e) => {
        e.preventDefault();
        glideTo(0);
      }}
      className="inline-flex items-center gap-2 self-start rounded-full font-body text-sm text-paper/50 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy md:self-auto"
    >
      <span className="-rotate-90">
        <AnimatedIcon icon="arrow-right" size={16} />
      </span>
      Back to top
    </IconHoverGroup>
  );
}
