"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { CricketBall } from "@/components/animate-ui/icons/cricket";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** The story line. */
export function ScoreProgressMarker({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const reducedMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState<{ top: number; height: number } | null>(null);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const markers = container.querySelectorAll<HTMLElement>("[data-rail-marker]");
    if (markers.length < 2) return;
    const base = container.getBoundingClientRect().top;
    const centre = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return r.top + r.height / 2 - base;
    };
    const top = centre(markers[0]);
    const bottom = centre(markers[markers.length - 1]);
    setBounds((prev) =>
      prev && Math.abs(prev.top - top) < 1 && Math.abs(prev.height - (bottom - top)) < 1
        ? prev
        : { top, height: bottom - top },
    );
  }, [containerRef]);

  useEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [containerRef, measure]);

  // Cards slide in as they reveal, which moves the markers a little —
  // re-measure while scrolling so the line always meets them exactly.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", measure);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start center", "end center"],
  });
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 1080]);

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      className="absolute left-4 w-[3px] -translate-x-1/2 rounded-full bg-ink/10 md:left-1/2"
      style={bounds ? { top: bounds.top, height: bounds.height } : { top: 0, bottom: 0, opacity: 0 }}
    >
      {!reducedMotion && (
        <>
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-energy via-data to-pitch"
          />
          <motion.div
            style={{ top, rotate }}
            className="absolute left-1/2 z-20 -mt-4 -ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-ball text-paper shadow-[0_8px_18px_-6px_rgba(200,16,46,0.7)] ring-[3px] ring-paper"
          >
            <CricketBall size={20} />
          </motion.div>
        </>
      )}
    </div>
  );
}
