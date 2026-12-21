"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LeatherBall } from "@/components/icons/LeatherBall";
import { site } from "@/content/site";

/**
 * First ball: a big "K" comes up, the ball is bowled in, bounces twice and settles beside it as the saffron
 * dot of the K. mark. Then the page lifts. All of the motion, the lift included, is CSS (globals.css, "Page loader");
 * this only lets a click or key skip ahead, holds the scroll meanwhile, and clears up afterwards.
 */
const BALL = 56;
const DOT = 22;
/** The parts of the exit, moved forward together when it is skipped. */
const EXIT = ["km-lift", "km-edge", "km-hide"];

/** `animation` shorthand: name, duration, delay. Every part holds its start until its turn and its end after it. */
const play = (name: string, seconds: number, delay = 0, easing = "cubic-bezier(0.22, 1, 0.36, 1)"): CSSProperties => ({
  animation: `${name} ${seconds}s ${easing} ${delay}s both`,
});

const exitOf = (root: HTMLElement | null) =>
  (root?.getAnimations({ subtree: true }) ?? []).filter(
    (a): a is CSSAnimation => a instanceof CSSAnimation && EXIT.includes(a.animationName),
  );

/** Milliseconds until it lifts; zero or less once it has. */
function untilLift(root: HTMLElement | null) {
  const lift = exitOf(root).find((a) => a.animationName === "km-lift");
  return lift ? Number(lift.effect?.getTiming().delay ?? 0) - Number(lift.currentTime ?? 0) : 0;
}

function skipToLift(root: HTMLElement | null) {
  const ahead = untilLift(root);
  if (ahead <= 0) return;
  for (const a of exitOf(root)) a.currentTime = Number(a.currentTime ?? 0) + ahead;
}

export function Loader() {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // It may already have finished by the time this runs, so follow the animations themselves rather than a clock.
  useEffect(() => {
    let live = true;
    const skip = () => skipToLift(rootRef.current);
    Promise.allSettled(exitOf(rootRef.current).map((a) => a.finished)).then(() => live && setGone(true));
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      live = false;
      window.removeEventListener("keydown", skip);
    };
  }, []);

  useEffect(() => {
    if (!lenis || gone) return;
    const wait = untilLift(rootRef.current);
    if (wait <= 0) return;
    lenis.stop();
    const t = setTimeout(() => lenis.start(), wait);
    return () => {
      clearTimeout(t);
      lenis.start();
    };
  }, [lenis, gone]);

  if (gone) return null;

  return (
      <div
        ref={rootRef}
        aria-hidden="true"
        onClick={() => skipToLift(rootRef.current)}
        className="km-loader fixed inset-0 z-[300] flex items-center justify-center text-paper"
      >
        {/* Keeps the ball's run-up from widening the page; the curved edge outside it still shows. */}
        <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
          <div className="relative flex items-end">
            <span className="block overflow-hidden pt-[0.06em] pr-[0.04em] font-display text-[clamp(7rem,22vw,11rem)] leading-[0.8] font-bold tracking-tighter">
              <span className="block" style={play("km-rise", 0.7)}>
                K
              </span>
            </span>

            {/* The slot the ball lands in */}
            <span className="relative mb-[0.35rem] ml-1 block shrink-0" style={{ width: DOT, height: DOT }}>
              <span className="absolute inset-0 rounded-full bg-energy" style={play("km-dot", 0.5, 1.22)} />
              <span
                className="absolute inset-0 rounded-full border-[1.5px] border-energy opacity-0"
                style={{ ...play("km-ring", 0.5, 1.25), animationFillMode: "forwards" }}
              />

              <span className="absolute" style={{ width: BALL, height: BALL, left: (DOT - BALL) / 2, top: DOT - BALL }}>
                <span className="block h-full w-full" style={play("km-across", 1.1, 0.15, "cubic-bezier(0.25, 0.6, 0.35, 1)")}>
                  <span className="block h-full w-full origin-bottom" style={play("km-settle", 0.35, 1.22, "ease-out")}>
                    <span
                      className="absolute inset-x-1 -bottom-1.5 h-2 rounded-[50%] bg-ink"
                      style={play("km-shadow", 1.1, 0.15, "linear")}
                    />
                    <span className="block h-full w-full" style={play("km-bounce", 1.1, 0.15, "linear")}>
                      <span className="block" style={play("km-spin", 1.1, 0.15, "cubic-bezier(0.25, 0.6, 0.35, 1)")}>
                        <LeatherBall size={BALL} />
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            </span>
          </div>

          <div className="mt-f34 text-center">
            <p className="overflow-hidden pb-1 font-display text-2xl font-semibold tracking-[-0.03em]">
              <span className="block" style={play("km-rise", 0.6, 0.95)}>
                {site.name}
              </span>
            </p>
            <p className="mt-1 overflow-hidden font-mono text-meta text-paper/70">
              <span className="block" style={play("km-rise", 0.6, 1.1)}>
                {site.rotatingWords[0]}
              </span>
            </p>
          </div>
        </div>
      </div>
  );
}
