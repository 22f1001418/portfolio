"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { LeatherBall } from "@/components/icons/LeatherBall";
import { site } from "@/content/site";

/**
 * First ball: a big "K" is on screen, the ball is bowled in, bounces twice and
 * settles beside it — turning into the saffron dot of the K. mark. Then the page lifts.
 */
const FLIGHT_S = 1.0;
const LAND_MS = 1100;
const LIFT_MS = 1950;
const SOFT = [0.22, 1, 0.36, 1] as const;
const BALL = 56;
const DOT = 22;

type Phase = "bowl" | "landed" | "lift";

export function Loader() {
  const [phase, setPhase] = useState<Phase>("bowl");
  const [gone, setGone] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = [
      setTimeout(() => setPhase("landed"), reduced ? 0 : LAND_MS),
      setTimeout(() => setPhase("lift"), reduced ? 0 : LIFT_MS),
    ];
    const skip = () => setPhase("lift");
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (phase === "lift" || gone) lenis.start();
    else lenis.stop();
  }, [lenis, phase, gone]);

  const landed = phase !== "bowl";

  return (
    <>
      <noscript>
        <style>{`.km-loader{display:none}`}</style>
      </noscript>
      <AnimatePresence onExitComplete={() => setGone(true)}>
        {phase !== "lift" && !gone && (
          <motion.div
            key="loader"
            aria-hidden="true"
            onClick={() => setPhase("lift")}
            exit={{
              y: "-100%",
              borderBottomLeftRadius: "50% 14%",
              borderBottomRightRadius: "50% 14%",
              transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] },
            }}
            className="km-loader fixed inset-0 z-[300] flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#16409a,var(--color-pitch)_42%,var(--color-ink))] text-paper"
          >
            <div className="flex flex-col items-center">
              {/* The mark: K, then the slot the ball lands in */}
              <div className="relative flex items-end">
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={
                    landed
                      ? { opacity: 1, y: 0, filter: "blur(0px)", scaleY: [1, 0.96, 1], scaleX: [1, 1.02, 1] }
                      : { opacity: 1, y: 0, filter: "blur(0px)" }
                  }
                  transition={{ duration: landed ? 0.45 : 0.6, ease: SOFT }}
                  style={{ transformOrigin: "50% 100%" }}
                  className="font-display text-[clamp(7rem,22vw,11rem)] leading-[0.8] font-bold tracking-tighter"
                >
                  K
                </motion.span>

                <span
                  className="relative mb-[0.35rem] ml-2 block shrink-0"
                  style={{ width: DOT, height: DOT }}
                >
                  {/* Saffron dot, revealed as the ball settles into it */}
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: landed ? 1 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18, delay: landed ? 0.18 : 0 }}
                    className="absolute inset-0 rounded-full bg-energy"
                  />
                  {landed && (
                    <motion.span
                      initial={{ scale: 1, opacity: 0.55 }}
                      animate={{ scale: 4.5, opacity: 0 }}
                      transition={{ duration: 0.9, delay: 0.1, ease: SOFT }}
                      className="absolute inset-0 rounded-full border-[1.5px] border-energy"
                    />
                  )}

                  {/* The ball: bowled from the left, two bounces, then it becomes the dot */}
                  <motion.span
                    initial={{ x: "-70vw", y: -240, rotate: 0, scale: 1, opacity: 1 }}
                    animate={
                      landed
                        ? { x: "0vw", y: 0, rotate: 900, scale: DOT / BALL, opacity: 0 }
                        : { x: "0vw", y: [-240, 0, -84, 0, -20, 0], rotate: 900 }
                    }
                    transition={
                      landed
                        ? {
                            scale: { duration: 0.45, ease: SOFT },
                            opacity: { duration: 0.3, delay: 0.15, ease: "easeOut" },
                          }
                        : {
                            delay: 0.1,
                            x: { duration: FLIGHT_S, ease: [0.25, 0.65, 0.35, 1] },
                            rotate: { duration: FLIGHT_S, ease: [0.25, 0.65, 0.35, 1] },
                            y: {
                              duration: FLIGHT_S,
                              times: [0, 0.42, 0.64, 0.82, 0.92, 1],
                              ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
                            },
                          }
                    }
                    className="absolute block"
                    style={{
                      width: BALL,
                      height: BALL,
                      left: (DOT - BALL) / 2,
                      top: (DOT - BALL) / 2,
                    }}
                  >
                    <span className="block [filter:drop-shadow(0_10px_14px_rgba(0,0,0,0.35))]">
                      <LeatherBall size={BALL} />
                    </span>
                  </motion.span>
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={landed ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.6, delay: 0.25, ease: SOFT }}
                className="mt-8 text-center"
              >
                <p className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                  {site.name}
                </p>
                <p className="mt-2 font-mono text-[11px] tracking-[0.28em] text-paper/60 uppercase">
                  {site.rotatingWords[0]}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
