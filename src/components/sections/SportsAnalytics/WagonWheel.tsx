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
  4: { stroke: "stroke-[#7fb0ff]", dot: "bg-[#7fb0ff]", hex: "#7fb0ff" },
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
    const runs = list.reduce((sum, s) => sum + s.runs, 0);
    const sum = (r: number[]) => list.filter((s) => r.includes(s.runs)).reduce((t, s) => t + s.runs, 0);
    return {
      runs,
      balls: list.length,
      strikeRate: list.length ? (runs / list.length) * 100 : 0,
      boundaryShare: runs ? (sum([4, 6]) / runs) * 100 : 0,
      dots: list.filter((s) => s.runs === 0).length,
      split: [
        { key: "6s", runs: sum([6]), cls: "bg-energy" },
        { key: "4s", runs: sum([4]), cls: "bg-[#7fb0ff]" },
        { key: "Running", runs: sum([1, 2, 3]), cls: "bg-sky" },
      ],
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
    <div className="grid grid-cols-1 gap-10 rounded-[28px] bg-paper/[0.035] p-5 ring-1 ring-paper/10 sm:p-8 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:gap-12 lg:p-10">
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
      <div className="flex flex-wrap justify-center gap-1" role="group" aria-label="Show shots by runs">
        <button
          type="button"
          onClick={() => {
            setFilter(null);
            setActiveIndex(null);
          }}
          aria-pressed={filter === null}
          className={cn(
            "rounded-full px-2.5 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy",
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
              "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy",
              filter === r ? "bg-paper text-ink" : "bg-paper/10 text-paper/70 hover:bg-paper/15",
            )}
          >
            <span className={cn("h-2.5 w-2.5 rounded-full", RUN_STYLE[r].dot)} />
            {r === 0 ? "Dot" : r === 4 ? "4s" : r === 6 ? "6s" : r}
          </button>
        ))}
      </div>

      </div>

      {/* The readout: what the shots on screen add up to. */}
      <div className="flex min-w-0 flex-col" aria-live="polite">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-bold text-paper sm:text-2xl">How I read an innings</h3>
          <span className="shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] text-paper/55 ring-1 ring-paper/15">
            Sample data
          </span>
        </div>

        <p className="mt-8 flex items-baseline gap-3">
          <span className="font-display text-[clamp(3.5rem,8vw,5.5rem)] leading-[0.85] font-bold tracking-tight text-paper tabular-nums">
            {totals.runs}
          </span>
          <span className="font-body text-base text-paper/60">
            runs off {totals.balls} {totals.balls === 1 ? "ball" : "balls"}
          </span>
        </p>

        <dl className="mt-8 grid grid-cols-3 divide-x divide-paper/10 border-y border-paper/10">
          {[
            { label: "Strike rate", value: totals.strikeRate.toFixed(1) },
            { label: "From boundaries", value: `${Math.round(totals.boundaryShare)}%` },
            { label: "Dot balls", value: String(totals.dots) },
          ].map((stat, i) => (
            <div key={stat.label} className={cn("py-4", i === 0 ? "pr-4" : "px-4")}>
              <dd className="font-display text-2xl leading-none font-bold text-paper tabular-nums sm:text-[28px]">
                {stat.value}
              </dd>
              <dt className="mt-2 font-body text-[13px] text-paper/55">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-7">
          <p className="mb-3 font-body text-sm text-paper/60">Where the runs came from</p>
          <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-paper/10">
            {totals.split.map((part) =>
              part.runs > 0 ? (
                <motion.span
                  key={part.key}
                  layout
                  className={cn("h-full first:rounded-l-full last:rounded-r-full", part.cls)}
                  style={{ flexGrow: part.runs }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              ) : null,
            )}
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-body text-[13px] text-paper/65">
            {totals.split.map((part) => (
              <li key={part.key} className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", part.cls)} />
                {part.key}
                <span className="font-mono text-paper/90 tabular-nums">{part.runs}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto min-h-[88px] border-t border-paper/10 pt-5 max-md:mt-8">
          {active ? (
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="flex items-center gap-2.5 font-display text-lg font-bold text-paper">
                <span className={cn("h-2.5 w-2.5 rounded-full", RUN_STYLE[active.runs].dot)} />
                {active.runs} {active.runs === 1 ? "run" : "runs"} · {active.zone}
              </p>
              <p className="mt-1 font-body text-paper/65">{active.note}</p>
            </motion.div>
          ) : (
            <p className="font-body text-paper/50">
              Hover, tap, or tab through the wheel to see each shot.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
