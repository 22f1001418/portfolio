"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { cricketShots, type CricketShot } from "@/content/cricketDemoData";
import { useReducedMotion } from "@/lib/useReducedMotion";

const SIZE = 400;
const CENTER = SIZE / 2;
const ROPE = 172;
/** The inner ring sits at the golden section of the ground. */
const RING = ROPE * 0.618;

/** How far each shot runs, as a share of the ground: a dot stops short, twos reach the ring, a six clears the rope. */
const REACH: Record<CricketShot["runs"], number> = { 0: 0.382, 1: 0.5, 2: 0.618, 3: 0.786, 4: 1, 6: 1.09 };

const LOOK: Record<CricketShot["runs"], { line: string; chip: string }> = {
  0: { line: "stroke-paper/30", chip: "bg-[#33456f] text-paper/80" },
  1: { line: "stroke-sky/60", chip: "bg-sky text-ink" },
  2: { line: "stroke-sky/60", chip: "bg-sky text-ink" },
  3: { line: "stroke-sky/60", chip: "bg-sky text-ink" },
  4: { line: "stroke-data-light", chip: "bg-data-light text-ink" },
  6: { line: "stroke-energy", chip: "bg-energy text-ink" },
};

const sum = (list: CricketShot[]) => list.reduce((total, s) => total + s.runs, 0);
const GROUPS = [
  { key: "6s", has: (s: CricketShot) => s.runs === 6, bar: "bg-energy" },
  { key: "4s", has: (s: CricketShot) => s.runs === 4, bar: "bg-data-light" },
  { key: "Running", has: (s: CricketShot) => s.runs > 0 && s.runs < 4, bar: "bg-sky" },
].map((g) => ({ ...g, runs: sum(cricketShots.filter(g.has)) }));
type Group = (typeof GROUPS)[number];

const TOTAL = sum(cricketShots);
const STATS = [
  { label: "Strike rate", value: ((TOTAL / cricketShots.length) * 100).toFixed(1) },
  { label: "From boundaries", value: `${Math.round(((GROUPS[0].runs + GROUPS[1].runs) / TOTAL) * 100)}%` },
  { label: "Dot balls", value: String(cricketShots.filter((s) => s.runs === 0).length) },
];

/** Where each shot ends. Rounded, because server and browser can differ in the last digit. */
const ENDS = cricketShots.map(({ angle, runs }) => {
  const rad = ((angle - 90) * Math.PI) / 180;
  const at = (fn: (r: number) => number) => Math.round((CENTER + ROPE * REACH[runs] * fn(rad)) * 100) / 100;
  return { x: at(Math.cos), y: at(Math.sin) };
});

const angleGap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);

export function WagonWheel() {
  const reducedMotion = useReducedMotion();
  const wheelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wheelRef, { once: true, amount: 0.4 });
  const [picked, setPicked] = useState<number | null>(null);
  const [group, setGroup] = useState<Group | null>(null);

  const draw = inView || reducedMotion;
  const active = picked === null ? null : cricketShots[picked];
  const isShown = (i: number) => !group || group.has(cricketShots[i]);
  const shown = cricketShots.filter((_, i) => isShown(i));
  /** Full strength, held back, or almost gone. */
  const strength = (i: number) => (!isShown(i) ? 0.12 : picked === null || picked === i ? 1 : 0.4);

  // Anywhere over the ground picks the nearest shot by direction, so the whole wheel is the target.
  const pickFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < rect.width * 0.08) return;
    const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 450) % 360;
    const nearest = cricketShots
      .map((s, i) => ({ i, gap: angleGap(s.angle, angle) }))
      .filter(({ i }) => isShown(i))
      .sort((a, b) => a.gap - b.gap)[0];
    setPicked(nearest.i);
  };

  return (
    <div className="grid grid-cols-1 gap-f34 md:grid-cols-2 md:items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-f55">
      <div
        ref={wheelRef}
        aria-hidden="true"
        onPointerMove={pickFromPointer}
        onPointerDown={pickFromPointer}
        className="relative mx-auto aspect-square w-full max-w-[377px] cursor-crosshair touch-pan-y"
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
          <defs>
            <radialGradient id="ww-ground">
              <stop offset="0" stopColor="#1d4a94" />
              <stop offset="1" stopColor="#102a5c" />
            </radialGradient>
          </defs>
          <circle cx={CENTER} cy={CENTER} r={ROPE} fill="url(#ww-ground)" className="stroke-paper/60" strokeWidth={2} />
          <circle cx={CENTER} cy={CENTER} r={RING} fill="none" className="stroke-paper/25" strokeDasharray="4 6" />
          <rect x={CENTER - 8} y={CENTER - 50} width={16} height={60} rx={2} fill="#e6d3a8" />

          {/* Drawn out from the bat, ball by ball, when the wheel comes into view. */}
          {cricketShots.map((shot, i) => (
            <motion.line
              key={i}
              x1={CENTER}
              y1={CENTER}
              x2={ENDS[i].x}
              y2={ENDS[i].y}
              strokeLinecap="round"
              className={LOOK[shot.runs].line}
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: draw ? 1 : 0, opacity: strength(i), strokeWidth: picked === i ? 5 : 2.5 }}
              transition={{
                pathLength: { duration: 0.5, delay: 0.1 + i * 0.08, ease: "easeOut" },
                default: { duration: 0.2 },
              }}
            />
          ))}
          <circle cx={CENTER} cy={CENTER} r={5} className="fill-ball" />
        </svg>

        {cricketShots.map((shot, i) => (
          <span
            key={i}
            style={{ left: `${(ENDS[i].x / SIZE) * 100}%`, top: `${(ENDS[i].y / SIZE) * 100}%` }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          >
            <motion.span
              initial={reducedMotion ? false : { scale: 0 }}
              animate={{ scale: !draw ? 0 : picked === i ? 1.3 : 1, opacity: strength(i) }}
              transition={{
                scale: { delay: picked === null ? 0.4 + i * 0.08 : 0, type: "spring", stiffness: 500, damping: 24 },
                opacity: { duration: 0.2 },
              }}
              className={cn(
                "flex h-[21px] w-[21px] items-center justify-center rounded-full font-mono text-[11px] font-semibold",
                LOOK[shot.runs].chip,
              )}
            >
              {shot.runs}
            </motion.span>
          </span>
        ))}
      </div>

      <div className="flex min-w-0 flex-col gap-f21">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-paper sm:text-2xl">How I read an innings</h3>
          <span className="shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] text-paper/65 ring-1 ring-paper/20">
            Sample data
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-f21">
          <p className="flex items-baseline gap-3">
            <span className="min-w-[1.15em] font-display text-[69px] leading-[0.85] font-semibold tracking-tighter text-paper tabular-nums">
              {sum(shown)}
            </span>
            <span className="font-body text-base text-paper/65">runs off {shown.length} balls</span>
          </p>

          {/* The two overs, ball by ball, as a scorecard writes them. */}
          <ol className="grid grid-cols-6 gap-2">
            {cricketShots.map((shot, i) => (
              <li key={i}>
                <button
                  type="button"
                  aria-label={`${shot.runs} runs, ${shot.zone}: ${shot.note}`}
                  aria-pressed={picked === i}
                  onClick={() => setPicked(i)}
                  onFocus={() => setPicked(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(i)}
                  style={{ opacity: strength(i) }}
                  className={cn(
                    "flex h-[34px] w-[34px] items-center justify-center rounded-full font-mono text-sm font-semibold transition-[opacity,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy",
                    LOOK[shot.runs].chip,
                    picked === i && "shadow-[0_0_0_2px_var(--color-ink),0_0_0_4px_var(--color-paper)]",
                  )}
                >
                  {shot.runs}
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* The picked shot. Fixed height, so nothing below it jumps. */}
        <div className="flex min-h-[68px] flex-col justify-center rounded-2xl bg-paper/[0.06] px-f21 py-f13" aria-live="polite">
          {active ? (
            <>
              <p className="font-display text-base font-semibold text-paper">
                {active.runs} {active.runs === 1 ? "run" : "runs"}, {active.zone}
              </p>
              <p className="font-body text-[15px] text-paper/70">{active.note}</p>
            </>
          ) : (
            <p className="font-body text-[15px] text-paper/70">Hover or tap the wheel to see each shot.</p>
          )}
        </div>

        <dl className="grid grid-cols-3 gap-f13">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="font-body text-meta text-paper/65">{stat.label}</dt>
              <dd className="font-display text-2xl leading-none font-semibold tracking-tight text-paper tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div>
          <p className="mb-2 font-body text-sm text-paper/65">Where the runs came from</p>
          {/* Each part is as wide as its share, and shows only its own shots when pressed. */}
          <div className="flex gap-1">
            {GROUPS.map((g) => (
              <button
                key={g.key}
                type="button"
                aria-pressed={group === g}
                onClick={() => {
                  setGroup(group === g ? null : g);
                  setPicked(null);
                }}
                style={{ flexGrow: g.runs }}
                className={cn(
                  "flex h-11 basis-0 items-center justify-between gap-1 px-2.5 font-body text-sm font-medium text-ink transition-opacity duration-200 first:rounded-l-xl last:rounded-r-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy",
                  g.bar,
                  group && group !== g && "opacity-40",
                )}
              >
                {g.key}
                <span className="font-mono tabular-nums">{g.runs}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
