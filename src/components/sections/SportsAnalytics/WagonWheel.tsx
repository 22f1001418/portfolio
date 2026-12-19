"use client";

import { motion, useInView } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { cricketShots } from "@/content/cricketDemoData";
import { useReducedMotion } from "@/lib/useReducedMotion";

const SIZE = 340;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2 - 20;
const RUNS = [0, 1, 2, 3, 4, 6] as const;
type Runs = (typeof RUNS)[number];

const RUN_STYLE: Record<number, { stroke: string; dot: string; hex: string }> = {
  0: { stroke: "stroke-paper/30", dot: "bg-paper/50", hex: "#faf7f1" },
  1: { stroke: "stroke-sky/45", dot: "bg-sky/70", hex: "#e6eefc" },
  2: { stroke: "stroke-sky/60", dot: "bg-sky/85", hex: "#e6eefc" },
  3: { stroke: "stroke-sky/75", dot: "bg-sky", hex: "#e6eefc" },
  4: { stroke: "stroke-sunset/80", dot: "bg-sunset", hex: "#f26a1b" },
  6: { stroke: "stroke-energy/80", dot: "bg-energy", hex: "#ff8f1f" },
};

function round(n: number) {
  // Server and browser can differ in the last float digit; rounding keeps hydration stable.
  return Math.round(n * 100) / 100;
}

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg - 90) * (Math.PI / 180);
  return {
    x: round(CENTER + radius * Math.cos(rad)),
    y: round(CENTER + radius * Math.sin(rad)),
  };
}

const angleGap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);

export function WagonWheel() {
  const reducedMotion = useReducedMotion();
  const wheelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wheelRef, { once: true, amount: 0.4 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<Runs | null>(null);
  const active = activeIndex !== null ? cricketShots[activeIndex] : null;

  const shown = useMemo(
    () => cricketShots.map((s) => filter === null || s.runs === filter),
    [filter],
  );
  const totals = useMemo(() => {
    const list = cricketShots.filter((_, i) => shown[i]);
    return {
      runs: list.reduce((sum, s) => sum + s.runs, 0),
      balls: list.length,
    };
  }, [shown]);
  const counts = useMemo(
    () => Object.fromEntries(RUNS.map((r) => [r, cricketShots.filter((s) => s.runs === r).length])),
    [],
  );

  // Anywhere over the ground picks the nearest shot by direction — the whole wheel is the target.
  const pickFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = wheelRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < rect.width * 0.08) return;
    const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 90 + 360) % 360;
    let best: number | null = null;
    cricketShots.forEach((s, i) => {
      if (!shown[i]) return;
      if (best === null || angleGap(s.angle, angle) < angleGap(cricketShots[best].angle, angle)) {
        best = i;
      }
    });
    if (best !== null) setActiveIndex(best);
  };

  const draw = inView || reducedMotion;

  return (
    <div className="flex flex-col items-center gap-5">
      <div
        ref={wheelRef}
        onPointerMove={pickFromPointer}
        onPointerDown={pickFromPointer}
        className="relative aspect-square w-full max-w-[340px] shrink-0 cursor-crosshair touch-pan-y"
      >
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="ww-ground">
              <circle cx={CENTER} cy={CENTER} r={RADIUS} />
            </clipPath>
          </defs>

          {/* Ground with mowing stripes */}
          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="#123067" />
          <g clipPath="url(#ww-ground)">
            {Array.from({ length: 9 }).map((_, i) => (
              <rect
                key={i}
                x={CENTER - RADIUS + i * ((RADIUS * 2) / 9)}
                y={CENTER - RADIUS}
                width={(RADIUS * 2) / 18}
                height={RADIUS * 2}
                fill="#ffffff"
                opacity={0.035}
              />
            ))}
          </g>

          {/* Boundary rope and 30-yard circle */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS - 2}
            fill="none"
            stroke="#faf7f1"
            strokeOpacity={0.7}
            strokeWidth={2}
            strokeDasharray="1 5"
            strokeLinecap="round"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS * 0.55}
            fill="none"
            stroke="#faf7f1"
            strokeOpacity={0.25}
            strokeDasharray="4 5"
          />

          {/* Pitch, striker's crease at the centre */}
          <rect x={CENTER - 8} y={CENTER - 50} width={16} height={60} rx={2} fill="#e6d3a8" />
          <path
            d={`M${CENTER - 11} ${CENTER} h22 M${CENTER - 11} ${CENTER - 40} h22`}
            stroke="#faf7f1"
            strokeWidth={1}
          />

          {/* Shots, drawn out from the bat when the wheel comes into view */}
          {cricketShots.map((shot, i) => {
            const p = polar(shot.angle, RADIUS * 0.92);
            const isActive = activeIndex === i;
            const dimmed = !shown[i] || (activeIndex !== null && !isActive);
            return (
              <motion.line
                key={i}
                x1={CENTER}
                y1={CENTER}
                x2={p.x}
                y2={p.y}
                strokeLinecap="round"
                className={RUN_STYLE[shot.runs].stroke}
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{
                  pathLength: draw ? 1 : 0,
                  opacity: !shown[i] ? 0.06 : dimmed ? 0.35 : 1,
                  strokeWidth: isActive ? 4 : 2,
                }}
                transition={{
                  pathLength: { duration: 0.5, delay: 0.1 + i * 0.08, ease: "easeOut" },
                  default: { duration: 0.2 },
                }}
              />
            );
          })}

          {/* The ball runs out along the picked shot */}
          {active && !reducedMotion && (
            <motion.circle
              key={activeIndex}
              r={5}
              fill="var(--color-ball)"
              stroke="#faf7f1"
              strokeWidth={1.5}
              initial={{ cx: CENTER, cy: CENTER }}
              animate={{
                cx: polar(active.angle, RADIUS * 0.92).x,
                cy: polar(active.angle, RADIUS * 0.92).y,
              }}
              transition={{ duration: 0.45, ease: [0.2, 0.7, 0.3, 1] }}
            />
          )}
          <circle cx={CENTER} cy={CENTER} r={4} className="fill-ball" />
        </svg>

        {cricketShots.map((shot, i) => {
          const p = polar(shot.angle, RADIUS * 0.92);
          const isActive = activeIndex === i;
          return (
            <button
              key={i}
              type="button"
              disabled={!shown[i]}
              onFocus={() => setActiveIndex(i)}
              onClick={() => setActiveIndex(i)}
              aria-label={`${shot.runs} runs, ${shot.zone}: ${shot.note}`}
              aria-pressed={isActive}
              className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-energy disabled:pointer-events-none"
              style={{ left: `${(p.x / SIZE) * 100}%`, top: `${(p.y / SIZE) * 100}%` }}
            >
              <motion.span
                initial={reducedMotion ? false : { scale: 0 }}
                animate={{
                  scale: !draw ? 0 : isActive ? 1.6 : 1,
                  opacity: shown[i] ? 1 : 0.15,
                }}
                transition={{
                  scale: { delay: isActive ? 0 : 0.5 + i * 0.08, type: "spring", stiffness: 500, damping: 20 },
                }}
                className={cn(
                  "block h-3 w-3 rounded-full ring-2 ring-[#123067]",
                  RUN_STYLE[shot.runs].dot,
                  isActive && "shadow-[0_0_0_5px_rgba(255,143,31,0.25)]",
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Filter by runs */}
      <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Show shots by runs">
        <button
          type="button"
          onClick={() => {
            setFilter(null);
            setActiveIndex(null);
          }}
          aria-pressed={filter === null}
          className={cn(
            "rounded-full px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy",
            filter === null ? "bg-energy text-ink" : "bg-paper/10 text-paper/70 hover:bg-paper/15",
          )}
        >
          All
        </button>
        {RUNS.filter((r) => counts[r] > 0).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => {
              setFilter((f) => (f === r ? null : r));
              setActiveIndex(null);
            }}
            aria-pressed={filter === r}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy",
              filter === r ? "bg-paper text-ink" : "bg-paper/10 text-paper/70 hover:bg-paper/15",
            )}
          >
            <span className={cn("h-2.5 w-2.5 rounded-full", RUN_STYLE[r].dot)} />
            {r === 0 ? "Dot" : r === 4 ? "4s" : r === 6 ? "6s" : r}
          </button>
        ))}
      </div>

      <div className="w-full rounded-2xl border border-ink/10 bg-paper p-5 sm:p-6" aria-live="polite">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
          <p className="font-display text-3xl leading-none font-bold text-ink tabular-nums">
            {totals.runs}
            <span className="ml-1.5 font-body text-sm font-normal text-ink-muted">
              runs off {totals.balls} {totals.balls === 1 ? "ball" : "balls"}
            </span>
          </p>
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: active ? RUN_STYLE[active.runs].hex : "transparent" }}
          />
        </div>
        <div className="min-h-[72px] pt-3">
          {active ? (
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="mb-1 font-display text-xl font-bold text-ink">
                {active.runs} {active.runs === 1 ? "run" : "runs"} · {active.zone}
              </p>
              <p className="font-body text-ink-muted">{active.note}</p>
            </motion.div>
          ) : (
            <p className="font-body text-ink-muted">
              Hover, tap, or tab through the wheel to see each shot.
            </p>
          )}
        </div>
        <p className="mt-3 border-t border-ink/10 pt-3 font-body text-xs text-ink-muted">
          Sample data — illustrative, not a real innings
        </p>
      </div>
    </div>
  );
}
