"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * A set of filters with one pill that slides to the chosen one.
 * "segment" is the joined-up switch; "rail" is a side list on laptops and a swipeable row on smaller screens.
 */
export function FilterPills<T extends string>({
  id,
  label,
  options,
  value,
  onChange,
  variant,
  className,
}: {
  /** Unique per set, so two sets never share a pill. */
  id: string;
  label: string;
  options: { id: T; label: string; count: number }[];
  value: T;
  onChange: (value: T) => void;
  variant: "segment" | "rail";
  className?: string;
}) {
  const segment = variant === "segment";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        segment
          ? "flex rounded-full bg-mist p-1 ring-1 ring-ink/10"
          : "flex gap-1 overflow-x-auto p-1 [scrollbar-width:none] lg:flex-col [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative isolate flex h-11 shrink-0 items-center gap-2 rounded-full px-4 font-body text-[15px] font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-energy",
              segment ? "flex-1 justify-center" : "lg:justify-between",
              active ? (segment ? "text-paper" : "text-pitch") : "text-ink-muted hover:text-ink",
            )}
          >
            {active ? (
              <motion.span
                layoutId={`${id}-pill`}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                className={cn("absolute inset-0 -z-10 rounded-full", segment ? "bg-ink" : "bg-sky")}
              />
            ) : null}
            {o.label}
            <span className={cn("font-mono text-xs", active && segment ? "text-energy" : active ? "text-pitch" : "text-ink-muted")}>{o.count}</span>
          </button>
        );
      })}
    </div>
  );
}
