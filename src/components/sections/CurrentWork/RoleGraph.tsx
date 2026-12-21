"use client";

import { animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatedIcon, IconHoverGroup, type IconName } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Seconds each of the three balls takes along its own line. */
const BRANCH = [0.95, 1.1, 1.25];

/** The main line, then one blue per point, dark to light: its line, its ball and its tile. */
const COLOURS = ["var(--color-data)", "var(--color-pitch)", "var(--color-data)", "var(--color-data-light)"];
/** Each tile, pale until its ball arrives. Ink on the lightest one: white would be too faint. */
const TILES = [
  "border-pitch/30 text-pitch group-data-lit:border-pitch group-data-lit:bg-pitch group-data-lit:text-paper",
  "border-data/35 text-data group-data-lit:border-data group-data-lit:bg-data group-data-lit:text-paper",
  "border-data-light/60 text-ink group-data-lit:border-data-light group-data-lit:bg-data-light",
];

type Point = { x: number; y: number };
type Shape = { w: number; h: number; start: Point; /** Seconds the one ball takes to the fork. */ lead: number; trunk: string; branches: string[] };

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const easeIn = (t: number) => t * t * (1.6 - 0.6 * t);
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** The middle of an element inside the box, from layout alone: a fade or slide still running on it doesn't count. */
function centreIn(box: HTMLElement, el: HTMLElement): Point {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  for (let e: HTMLElement | null = el; e && e !== box; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x, y };
}

/**
 * The lines, drawn through wherever the text has put the start and the points.
 * Side by side (tablet and up): the line climbs away from the company name, then forks across to the points.
 * Stacked (phones): it drops straight from the location line, then forks into three lanes, one per point.
 */
function shapeOf(box: HTMLElement, start: HTMLElement, marks: HTMLElement[]): Shape {
  const a = centreIn(box, start);
  const p = marks.map((m) => centreIn(box, m));
  const w = box.offsetWidth;
  const h = box.offsetHeight;
  const base = { w, h, start: a };

  if (p[0].x > w * 0.3) {
    const reach = Math.max(55, p[0].x * 0.23);
    const sx = p[0].x - reach;
    const run = sx - a.x;
    // Up to the middle point's height, but never so steeply that it runs into the lines of the heading above.
    const s = { x: sx, y: Math.max(p[1].y, a.y - run * 0.33) };
    return {
      ...base,
      lead: 1.5,
      trunk: `M${a.x} ${a.y}C${a.x + run * 0.55} ${a.y} ${s.x - run * 0.5} ${s.y} ${s.x} ${s.y}`,
      branches: p.map((q) => `M${s.x} ${s.y}C${s.x + reach * 0.6} ${s.y} ${q.x - reach * 0.6} ${q.y} ${q.x} ${q.y}`),
    };
  }

  // Lanes run left of the tiles; each turns into its own.
  const lanes = [27, 27, 36].map((off) => p[0].x - off);
  const s = { x: lanes[0], y: p[0].y - 34 };
  const drop = (s.y - a.y) / 2;
  return {
    ...base,
    lead: 0.6,
    trunk: `M${a.x} ${a.y}C${a.x} ${a.y + drop} ${s.x} ${s.y - drop} ${s.x} ${s.y}`,
    branches: p.map((q, i) => {
      const lane = lanes[i];
      return `M${s.x} ${s.y}C${s.x} ${s.y + 9} ${lane} ${s.y + 8} ${lane} ${s.y + 17}L${lane} ${q.y - 13}Q${lane} ${q.y} ${lane + 13} ${q.y}L${q.x} ${q.y}`;
    }),
  };
}

/** One ball runs along the line from the heading's visible `data-start`, divides into three, and each lights the tile beside its text. */
export function RoleGraph({ heading, points }: { heading: ReactNode; points: { label: string; body: string; icon: IconName }[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  /** Where the run has got to, in seconds: kept when the lines are redrawn for a new width. */
  const clock = useRef(0);
  const reduced = useReducedMotion();
  const [shape, setShape] = useState<Shape | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    const head = headRef.current;
    const list = listRef.current;
    if (!box || !head || !list) return;
    const measure = () => {
      // Phones and wider screens each show their own start.
      const start = [...head.querySelectorAll<HTMLElement>("[data-start]")].find((el) => el.offsetParent);
      if (start) setShape(shapeOf(box, start, [...list.querySelectorAll<HTMLElement>("[data-mark]")]));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    ro.observe(head);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    const svg = svgRef.current;
    const list = listRef.current;
    if (!shape || !box || !svg || !list) return;
    const lead = shape.lead;
    const total = lead + Math.max(...BRANCH);
    const lines = [...svg.querySelectorAll<SVGPathElement>("[data-line]")].map((el) => ({ el, length: el.getTotalLength() }));
    const balls = [...svg.querySelectorAll<SVGGElement>("[data-ball]")];
    const items = [...list.children];

    // Moved directly, not through React: nothing re-renders while the balls run.
    const draw = (t: number) => {
      clock.current = t;
      lines.forEach(({ el, length }, i) => {
        const along = i === 0 ? easeIn(clamp(t / lead)) : easeOut(clamp((t - lead) / BRANCH[i - 1]));
        el.style.strokeDasharray = `${length} ${length}`;
        el.style.strokeDashoffset = `${length * (1 - along)}`;
        const at = el.getPointAtLength(length * along);
        balls[i].setAttribute("transform", `translate(${at.x} ${at.y})`);
        const running = i === 0 ? t > 0 && t < lead : t >= lead;
        balls[i].style.opacity = running ? "1" : "0";
        if (i > 0) items[i - 1].toggleAttribute("data-lit", t >= lead + BRANCH[i - 1] * 0.8);
      });
    };

    if (reduced) {
      draw(total);
      return;
    }
    draw(clock.current);

    let run: ReturnType<typeof animate> | null = null;
    const play = () => {
      if (run || clock.current >= total) return;
      run = animate(clock.current, total, { duration: total - clock.current, ease: "linear", onUpdate: draw });
    };
    // Starts once the fork is on screen; starts over after the section has been left completely.
    const enter = new IntersectionObserver(([e]) => e.isIntersecting && play(), { rootMargin: "0px 0px -25% 0px" });
    const leave = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) return;
      run?.stop();
      run = null;
      draw(0);
    });
    enter.observe(list.children[0]);
    leave.observe(box);
    return () => {
      run?.stop();
      enter.disconnect();
      leave.disconnect();
    };
  }, [shape, reduced]);

  return (
    <div
      ref={boxRef}
      className="relative md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-x-f34 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-x-f89"
    >
      {shape && (
        <svg
          ref={svgRef}
          aria-hidden="true"
          width={shape.w}
          height={shape.h}
          className="pointer-events-none absolute top-0 left-0 overflow-visible"
          fill="none"
          strokeLinecap="round"
        >
          <defs>
            {COLOURS.map((colour, i) => (
              <radialGradient key={i} id={`role-glow-${i}`}>
                <stop offset="0.25" stopColor={colour} stopOpacity="0.5" />
                <stop offset="1" stopColor={colour} stopOpacity="0" />
              </radialGradient>
            ))}
          </defs>
          {[shape.trunk, ...shape.branches].map((d, i) => (
            <path key={i} d={d} stroke="var(--color-ink)" strokeOpacity={0.1} strokeWidth={2} />
          ))}
          {[shape.trunk, ...shape.branches].map((d, i) => (
            <path key={i} data-line d={d} stroke={COLOURS[i]} strokeWidth={i === 0 ? 3 : 2} strokeDasharray="0 99999" />
          ))}
          <circle cx={shape.start.x} cy={shape.start.y} r={17} fill="url(#role-glow-0)" />
          <circle cx={shape.start.x} cy={shape.start.y} r={5} fill="var(--color-data)" />
          {[shape.trunk, ...shape.branches].map((_, i) => (
            <g key={i} data-ball style={{ opacity: 0 }}>
              {/* A branch's glow is wider than its tile, so it stays as a halo once the ball is home. */}
              <circle r={i === 0 ? 26 : 31} fill={`url(#role-glow-${i})`} />
              <circle r={i === 0 ? 9 : 6.5} fill={COLOURS[i]} />
            </g>
          ))}
        </svg>
      )}

      <div ref={headRef} className="md:self-center">
        {heading}
      </div>

      <ul ref={listRef} className="mt-f34 flex flex-col gap-f21 md:mt-0 md:gap-f34">
        {points.map((point, i) => (
          <IconHoverGroup as="li" key={point.label} className="group relative pl-[72px] md:pl-[62px]">
            <span
              data-mark
              className={cn(
                "absolute top-0 left-[22px] flex h-9 w-9 items-center justify-center rounded-xl border-2 bg-paper transition-colors duration-500 md:left-0 md:h-11 md:w-11",
                TILES[i],
              )}
            >
              <AnimatedIcon icon={point.icon} size={20} />
            </span>
            <h3 className="mb-1 font-display text-lg leading-snug font-bold text-balance text-ink md:text-xl">{point.label}</h3>
            <p className="max-w-[62ch] font-body text-sm leading-normal text-pretty text-ink-muted">{point.body}</p>
          </IconHoverGroup>
        ))}
      </ul>
    </div>
  );
}
