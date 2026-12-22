"use client";

import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CricketBat, CupTrophy } from "@/components/animate-ui/icons/cricket";
import { Confetti } from "@/components/primitives/Confetti";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type Milestone = { runs: number; headline: string; sub: string };

/** How long the banner holds before it slides away. */
export const BANNER_MS = 3500;

/** Fifty or a century: a TV broadcast banner with confetti, bottom middle. */
export function MilestoneBanner({ celebrating }: { celebrating: Milestone | null }) {
  const reducedMotion = useReducedMotion();
  return (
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
