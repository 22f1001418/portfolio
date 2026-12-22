"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BANNER_MS, MilestoneBanner, type Milestone } from "@/components/chrome/MilestoneBanner";
import { cn } from "@/lib/cn";

/** The page as a 20-over innings: the bottom is a century. Cricket counts balls, not decimals, so 2.5 overs is "2.3". */
const TOTAL_BALLS = 120;
const MILESTONES: Milestone[] = [
  { runs: 50, headline: "Fifty", sub: "Raise the bat." },
  { runs: 100, headline: "Century", sub: "Take a bow." },
];
/** Passing this far beyond a milestone in one go (a menu jump, a reload) isn't reaching it. */
const NEAR = 10;
/** Ends the innings just short of the very bottom, so a phone's sliding address bar can't leave it on 99. */
const SLACK = 100;

/**
 * Scroll progress as a small score. It never changes size and is never taken off the page, only faded, so nothing
 * around it can jump. Each part is written only when it has changed, without redrawing in React.
 */
export function ScoreboardProgress() {
  const badge = useRef<HTMLDivElement>(null);
  const runsText = useRef<HTMLSpanElement>(null);
  const oversText = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  const [celebrating, setCelebrating] = useState<Milestone | null>(null);
  /** Milestones already passed, per page: each is celebrated once. */
  const passed = useRef(new Set<string>());

  // The timer belongs to the banner on show, so scrolling can neither extend it nor cancel it.
  useEffect(() => {
    if (!celebrating) return;
    const t = setTimeout(() => setCelebrating(null), BANNER_MS);
    return () => clearTimeout(t);
  }, [celebrating]);

  useEffect(() => {
    // Held here: a queued frame can still run after React has cleared the refs.
    const el = badge.current!;
    const runsEl = runsText.current!;
    const oversEl = oversText.current!;
    const barEl = bar.current!;
    let scrollable = 1;
    let frame = 0;
    let lastBall = -1;
    let lastRuns = -1;

    const score = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / scrollable));
      // Comes in later than it leaves, so resting on the line can't make it blink.
      if (p > 0.03) el.dataset.on = "";
      else if (p < 0.01) delete el.dataset.on;
      barEl.style.transform = `scaleX(${p})`;

      const ball = Math.floor(p * TOTAL_BALLS);
      if (ball !== lastBall) {
        lastBall = ball;
        oversEl.textContent = `${Math.floor(ball / 6)}.${ball % 6} ov`;
      }

      const runs = Math.round(p * 100);
      if (runs === lastRuns) return;
      lastRuns = runs;
      runsEl.textContent = String(runs);
      for (const milestone of MILESTONES) {
        const key = `${pathname}:${milestone.runs}`;
        if (runs < milestone.runs || passed.current.has(key)) continue;
        passed.current.add(key);
        if (runs - milestone.runs <= NEAR) setCelebrating(milestone);
      }
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(score);
    };
    // Measured when the page's height changes, not on every scroll. clientHeight ignores a phone's address bar.
    const measure = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      scrollable = Math.max(1, scrollHeight - clientHeight - SLACK);
      queue();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", measure);
    };
  }, [pathname]);

  return (
    <>
      <span className="sr-only" role="status">
        {celebrating ? `${celebrating.headline}. ${celebrating.sub}` : ""}
      </span>
      <MilestoneBanner celebrating={celebrating} />

      <div
        ref={badge}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed right-3 bottom-3 z-[80] flex h-[34px] translate-y-2 items-center gap-2 overflow-hidden rounded-full bg-ink px-f13 text-paper opacity-0 ring-1 transition-[opacity,translate,box-shadow] duration-500 ease-out data-on:translate-y-0 data-on:opacity-100 sm:right-5 sm:bottom-5",
          celebrating ? "ring-energy" : "ring-paper/15",
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-ball" />
        <span className="flex font-pixel text-base leading-none">
          <span ref={runsText} className="w-[3ch] text-right" />
          <span className="text-paper/40">/0</span>
        </span>
        <span ref={oversText} className="w-[7ch] text-right font-mono text-[11px] text-paper/65 tabular-nums" />
        {/* The innings so far, as a hairline along the bottom edge. */}
        <span ref={bar} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-energy" style={{ transform: "scaleX(0)" }} />
      </div>
    </>
  );
}
