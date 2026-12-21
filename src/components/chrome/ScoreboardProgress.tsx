"use client";

import { AnimatePresence, animate, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CricketBat, CupTrophy } from "@/components/animate-ui/icons/cricket";
import { Confetti } from "@/components/primitives/Confetti";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Scroll progress as a TV score bug: 100% of the page = a century. */
const INNINGS_OVERS = 20;

type Milestone = { runs: number; headline: string; sub: string };

const MILESTONES: Milestone[] = [
  { runs: 50, headline: "Fifty", sub: "Raise the bat." },
  { runs: 100, headline: "Century", sub: "Take a bow." },
];

/** How long the banner holds before it slides away. */
const BANNER_MS = 3500;

/** Landing further than this past a milestone (a menu jump, a reload) isn't reaching it: no banner. */
const NEAR = 10;

/** Cricket counts balls, not decimals: 2.5 overs is "2.3". */
const TOTAL_BALLS = INNINGS_OVERS * 6;

function formatOvers(totalBalls: number) {
  return `${Math.floor(totalBalls / 6)}.${totalBalls % 6}`;
}

export function ScoreboardProgress() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const runsRef = useRef<HTMLSpanElement>(null);
  const oversRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [celebrating, setCelebrating] = useState<Milestone | null>(null);
  const pathname = usePathname();
  /** Milestones already passed, per page: each is celebrated once. */
  const reached = useRef<Set<string>>(new Set());

  // The timer belongs to the banner on show, so scrolling can neither extend it nor cancel it.
  useEffect(() => {
    if (!celebrating) return;
    const t = setTimeout(() => setCelebrating(null), BANNER_MS);
    return () => clearTimeout(t);
  }, [celebrating]);

  useEffect(() => {
    let scrollable = 0;
    let frame = 0;
    const score = () => {
      frame = 0;
      const p = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      const nextRuns = Math.round(p * 100);
      const balls = Math.floor(p * TOTAL_BALLS);
      // Nothing to score before the first ball: stay out of the hero.
      setVisible(balls / TOTAL_BALLS > 0.015);
      // The numbers change on nearly every frame, so they are written directly instead of redrawing the badge.
      if (runsRef.current) runsRef.current.textContent = String(nextRuns);
      if (oversRef.current) oversRef.current.textContent = `${formatOvers(balls)} ov`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;

      for (const milestone of MILESTONES) {
        const key = `${pathname}:${milestone.runs}`;
        if (nextRuns < milestone.runs || reached.current.has(key)) continue;
        reached.current.add(key);
        if (nextRuns - milestone.runs <= NEAR) setCelebrating(milestone);
      }
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(score);
    };
    // The page's height is measured when it changes, not on every scroll.
    const measure = () => {
      scrollable = document.documentElement.scrollHeight - window.innerHeight;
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
    // `visible`: the badge has just appeared, so fill it in.
  }, [pathname, visible]);

  return (
    <div className="pointer-events-none fixed right-3 bottom-3 z-[80] flex flex-col items-end sm:right-5 sm:bottom-5">
      <span className="sr-only" role="status" aria-live="polite">
        {celebrating ? `${celebrating.headline}. ${celebrating.sub}` : ""}
      </span>

      {/* Milestone: a TV broadcast banner, bottom middle. */}
      <AnimatePresence mode="wait">
        {celebrating && (
          <motion.div
            key={celebrating.runs}
            aria-hidden="true"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32, transition: { duration: 0.4, ease: [0.4, 0, 0.6, 1] } }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="fixed inset-x-0 bottom-20 z-[81] mx-auto w-[min(94vw,440px)] sm:bottom-8"
          >
            {!reducedMotion && (
              <Confetti
                count={celebrating.runs >= 100 ? 64 : 40}
                spread={celebrating.runs >= 100 ? 0.9 : 0.65}
                fall={0.45}
              />
            )}
            <motion.div
              initial={reducedMotion ? false : { clipPath: "inset(0 50% 0 50% round 20px)" }}
              animate={{ clipPath: "inset(0 0% 0 0% round 20px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-[84px] items-stretch overflow-hidden rounded-[20px] bg-[linear-gradient(100deg,var(--color-ink),#13265a)] text-paper shadow-[0_24px_50px_-20px_rgba(13,23,48,0.7)] ring-1 ring-paper/10"
            >
              {/* The number, on a slanted saffron plate */}
              <div className="relative flex w-[104px] shrink-0 items-center justify-center bg-energy pr-3 text-ink [clip-path:polygon(0_0,100%_0,84%_100%,0_100%)]">
                <CountUp
                  to={celebrating.runs}
                  className="font-pixel text-[40px] leading-none tabular-nums"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-center pl-2">
                <motion.p
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[26px] leading-none font-semibold tracking-[-0.035em]"
                >
                  {celebrating.headline}
                  <span className="text-energy">!</span>
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.38, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-1.5 font-body text-sm text-paper/70"
                >
                  {celebrating.sub}
                </motion.p>
              </div>

              {/* Raise the bat / lift the trophy */}
              <div className="flex shrink-0 items-center pr-5">
                <motion.span
                  initial={{ rotate: celebrating.runs >= 100 ? 0 : -70, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 13 }}
                  style={{ transformOrigin: "50% 100%" }}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-energy/15 text-energy ring-1 ring-energy/30"
                >
                  {celebrating.runs >= 100 ? (
                    <CupTrophy size={26} animate loop loopDelay={400} />
                  ) : (
                    <CricketBat size={26} animate loop loopDelay={400} />
                  )}
                </motion.span>
              </div>

              {/* Light sweep */}
              {!reducedMotion && (
                <motion.span
                  initial={{ x: "-120%" }}
                  animate={{ x: "320%" }}
                  transition={{ duration: 1.1, delay: 0.45, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent)]"
                />
              )}

              {/* Time on screen, running out along the bottom */}
              <motion.span
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: BANNER_MS / 1000, ease: "linear" }}
                style={{ transformOrigin: "0% 50%" }}
                className="absolute inset-x-0 bottom-0 h-[3px] bg-energy"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The score bug */}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="bug"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            aria-hidden="true"
            className={
              "relative flex items-center gap-2.5 overflow-hidden rounded-full border bg-ink py-2 pr-4 pl-3 text-paper transition-[box-shadow,border-color] duration-500 " +
              (celebrating
                ? "border-energy/60 shadow-[0_0_0_4px_rgba(255,143,31,0.25),0_6px_24px_rgba(13,23,48,0.25)]"
                : "border-paper/10 shadow-[0_6px_24px_rgba(13,23,48,0.25)]")
            }
          >
            {/* Pulses as it arrives, then rests: left running, this dot alone kept phones busy on every frame. */}
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full [animation-iteration-count:4] bg-ball opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ball" />
            </span>
            <span className="font-pixel text-lg leading-none tabular-nums">
              <span ref={runsRef} />
              <span className="text-paper/40">/0</span>
            </span>
            <span ref={oversRef} className="font-mono text-[11px] text-paper/65 tabular-nums" />
            {/* The innings so far, as a hairline along the bottom edge. */}
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-paper/10">
              <span ref={barRef} className="block h-full origin-left bg-energy will-change-transform" />
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Counts up to the milestone, like the scoreboard ticking over. */
function CountUp({ to, className }: { to: number; className?: string }) {
  const [value, setValue] = useState(Math.max(0, to - 10));
  useEffect(() => {
    const controls = animate(Math.max(0, to - 10), to, {
      duration: 0.7,
      delay: 0.15,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [to]);
  return <span className={className}>{value}</span>;
}
