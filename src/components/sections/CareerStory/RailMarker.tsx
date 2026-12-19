"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { AnimatedIcon, type IconName } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** A role's marker on the story line. */
export function RailMarker({
  icon,
  current,
  className,
}: {
  icon: IconName;
  current: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const [reached, setReached] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const next = r.top + r.height / 2 <= window.innerHeight / 2;
    if (next !== reached) setReached(next);
  });

  const filled = reached || reducedMotion;

  return (
    <span
      ref={ref}
      data-rail-marker
      aria-hidden="true"
      className={cn(
        "absolute z-10 flex items-center justify-center rounded-full ring-4 ring-paper transition-colors duration-300",
        filled
          ? current
            ? "bg-energy text-ink"
            : "bg-pitch text-paper"
          : "border-2 border-pitch/30 bg-paper text-transparent",
        className,
      )}
    >
      <AnimatePresence>
        {filled && (
          <motion.span
            key="icon"
            initial={{ scale: 0.3, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.3, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 18 }}
            className="inline-flex"
          >
            <AnimatedIcon icon={icon} size={18} playOnView={false} active />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
