"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/content";

/**
 * A row of projects that runs to the edge of the screen. Over the row, the mouse wheel moves it sideways
 * (eased, like the page's own scroll) until it reaches an end, then hands the wheel back to the page.
 */
export function WorkCarousel({ projects, total }: { projects: Project[]; total: number }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const target = useRef(0);
  const frame = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const [edge, setEdge] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const [bleed, setBleed] = useState({ left: 0, right: 0 });

  // How far the section's content sits from each screen edge: the track bleeds out by that much.
  useEffect(() => {
    const measure = () => {
      const el = frameRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      setBleed({ left: Math.round(r.left), right: Math.round(vw - r.right) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, []);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 });
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  /** Ease scrollLeft toward the target, one frame at a time. */
  const glide = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    if (frame.current !== null) return;
    let last = performance.now();
    const step = (now: number) => {
      const diff = target.current - el.scrollLeft;
      if (Math.abs(diff) < 0.5 || reduced) {
        el.scrollLeft = target.current;
        frame.current = null;
        sync();
        return;
      }
      // Time-based easing: the same feel at any frame rate.
      const dt = Math.min(now - last, 250);
      last = now;
      el.scrollLeft += diff * (1 - Math.exp(-dt / 110));
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [reduced, sync]);

  const scrollToTarget = useCallback(
    (next: number) => {
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      target.current = Math.max(0, Math.min(max, next));
      glide();
    },
    [glide],
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // Sideways swipes on a trackpad already scroll the row natively.
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.stopPropagation();
        return;
      }
      const max = el.scrollWidth - el.clientWidth;
      const dy = e.deltaY * (e.deltaMode === 1 ? 32 : 1);
      const from = frame.current === null ? el.scrollLeft : target.current;
      // At an end, the wheel belongs to the page again.
      if ((dy > 0 && from >= max - 1) || (dy < 0 && from <= 1)) return;
      e.preventDefault();
      e.stopPropagation(); // keep Lenis from also moving the page
      target.current = Math.max(0, Math.min(max, from + dy));
      glide();
    };

    // Touch, trackpad and keyboard scrolling move the row natively: keep the target in step.
    const onScroll = () => {
      if (frame.current === null) target.current = el.scrollLeft;
      sync();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    sync();
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [glide, sync]);

  /** One card's width plus the gap. */
  const stride = () => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 400;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    return first.offsetWidth + gap;
  };

  const go = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const s = stride();
    const base = frame.current === null ? el.scrollLeft : target.current;
    scrollToTarget(Math.round(base / s) * s + dir * s);
  };

  return (
    <div>
      {/* Full-bleed track: content lines up with the section, cards run off the screen's right edge. */}
      <div
        ref={frameRef}
      >
      <div style={{ marginLeft: -bleed.left, marginRight: -bleed.right } as CSSProperties}>
        <ul
          ref={trackRef}
          aria-label="Selected projects"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain py-6 [scrollbar-width:none] md:snap-none [&::-webkit-scrollbar]:hidden"
          style={{ paddingLeft: bleed.left, paddingRight: bleed.right, scrollPaddingLeft: bleed.left } as CSSProperties}
        >
          {projects.map((project) => (
            <li key={project.slug} className="w-[80vw] max-w-[400px] shrink-0 snap-start sm:w-[360px] lg:w-[390px]">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
      </div>

      {/* Controls: arrows and progress on the left, everything else on the right. */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {([-1, 1] as const).map((dir) => {
              const disabled = dir === -1 ? edge.start : edge.end;
              return (
                <button
                  key={dir}
                  type="button"
                  onClick={() => go(dir)}
                  disabled={disabled}
                  aria-label={dir === -1 ? "Previous projects" : "Next projects"}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-ink ring-1 ring-ink/15 transition-[background-color,color,opacity,box-shadow] duration-300 enabled:hover:bg-ink enabled:hover:text-paper enabled:hover:ring-ink disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy"
                >
                  <span className={cn("inline-flex", dir === -1 && "rotate-180")}>
                    <AnimatedIcon icon="arrow-right" size={17} playOnView={false} />
                  </span>
                </button>
              );
            })}
          </div>
          <div aria-hidden="true" className="hidden h-[3px] w-28 overflow-hidden rounded-full bg-ink/10 sm:block">
            <div
              className="h-full origin-left rounded-full bg-energy"
              style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
            />
          </div>
        </div>

        <AnimateIcon animateOnHover asChild>
        <Link
          href="/works"
          className="group inline-flex items-center gap-2.5 rounded-full bg-ink py-2 pr-2 pl-5 font-body text-sm font-semibold text-paper transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-14px_rgba(13,23,48,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
        >
          All works
          <span className="font-mono text-xs text-paper/55">{total}</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-energy text-ink">
            <AnimatedIcon icon="arrow-right" size={14} playOnView={false} />
          </span>
        </Link>
        </AnimateIcon>
      </div>
    </div>
  );
}
