"use client";

import { easeInOut } from "@/components/chrome/SmoothScroll";
import { useLenis } from "lenis/react";
import { IconHoverGroup, AnimatedIcon } from "@/components/icons/AnimatedIcon";

export function BackToTop() {
  const lenis = useLenis();
  return (
    <IconHoverGroup
      as="a"
      href="#hero"
      onClick={(e) => {
        e.preventDefault();
        if (lenis) lenis.scrollTo(0, { duration: 1.6, easing: easeInOut });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="inline-flex items-center gap-2 self-start rounded-full font-body text-sm text-paper/50 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy md:self-auto"
    >
      <span className="-rotate-90">
        <AnimatedIcon icon="arrow-right" size={16} playOnView={false} />
      </span>
      Back to top
    </IconHoverGroup>
  );
}
