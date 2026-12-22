"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Moving the mouse further than this while pressed is a drag, not a click. */
const DRAG_SLOP = 6;

/**
 * A row of cards that runs to the edge of the screen. Drag it by hand, use the arrows, or roll the mouse wheel over it:
 * the wheel moves it sideways until it reaches an end, then goes back to scrolling the page.
 */
export function Carousel({
  label,
  itemClassName,
  items,
  action,
}: {
  /** What the row holds, e.g. "projects": names the list and its arrows. */
  label: string;
  /** Width of one card. */
  itemClassName: string;
  items: { key: string; node: ReactNode }[];
  /** Sits opposite the arrows. */
  action?: ReactNode;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const frame = useRef<number | null>(null);
  /** Running while the browser itself glides the row to `target`. */
  const nativeGlide = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();
  const [edge, setEdge] = useState({ start: true, end: false });
  const barRef = useRef<HTMLDivElement>(null);
  const [bleed, setBleed] = useState({ left: 0, right: 0 });
  const [dragging, setDragging] = useState(false);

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
    const start = el.scrollLeft <= 2;
    const end = el.scrollLeft >= max - 2;
    // The bar is moved directly; the row itself is only redrawn on reaching or leaving an end.
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
    if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.08, max > 0 ? el.scrollLeft / max : 0)})`;
  }, []);

  /** Ease scrollLeft toward the target, one frame at a time. */
  const glide = useCallback(() => {
    const el = trackRef.current;
    if (!el || frame.current !== null) return;
    let last = performance.now();
    // Kept here, not read back: many screens round scrollLeft to whole pixels, which would swallow the last small steps.
    let at = el.scrollLeft;
    const step = (now: number) => {
      const diff = target.current - at;
      if (Math.abs(diff) < 0.5 || reduced) {
        el.scrollLeft = target.current;
        frame.current = null;
        sync();
        return;
      }
      // Time-based easing: the same feel at any frame rate.
      const dt = Math.min(now - last, 250);
      last = now;
      at += diff * (1 - Math.exp(-dt / 160));
      el.scrollLeft = at;
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [reduced, sync]);

  const scrollToTarget = useCallback(
    (next: number) => {
      const el = trackRef.current;
      if (!el) return;
      target.current = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, next));
      // A snapping row pulls every small step straight back to the card it left, so there the browser does the gliding.
      if (getComputedStyle(el).scrollSnapType !== "none") {
        if (nativeGlide.current) clearTimeout(nativeGlide.current);
        nativeGlide.current = setTimeout(() => (nativeGlide.current = null), 250);
        el.scrollTo({ left: target.current, behavior: reduced ? "instant" : "smooth" });
        return;
      }
      glide();
    },
    [glide, reduced],
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const stopGlide = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    };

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
      if (nativeGlide.current) {
        // Still on its way: over once the row has been still for a moment.
        clearTimeout(nativeGlide.current);
        nativeGlide.current = setTimeout(() => (nativeGlide.current = null), 150);
      } else if (frame.current === null) target.current = el.scrollLeft;
      sync();
    };

    // Dragging by hand, for the mouse only: touch already does this natively.
    let press: { x: number; left: number; moved: boolean } | null = null;
    let velocity = 0;
    let lastX = 0;
    let lastT = 0;
    const onMove = (e: PointerEvent) => {
      if (!press) return;
      const dx = e.clientX - press.x;
      if (!press.moved) {
        if (Math.abs(dx) < DRAG_SLOP) return;
        press.moved = true;
        setDragging(true);
      }
      const dt = Math.max(1, e.timeStamp - lastT);
      velocity = 0.7 * velocity + 0.3 * ((e.clientX - lastX) / dt);
      lastX = e.clientX;
      lastT = e.timeStamp;
      el.scrollLeft = press.left - dx;
    };
    const onUp = (e: PointerEvent) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (press?.moved) {
        // Let go while moving and it coasts a little; stop first and it stays put.
        const coast = e.timeStamp - lastT > 80 ? 0 : velocity * 260;
        target.current = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft - coast));
        glide();
        setDragging(false);
        // The click that ends a drag must not open the card under the mouse.
        const swallow = (c: MouseEvent) => {
          c.preventDefault();
          c.stopPropagation();
        };
        window.addEventListener("click", swallow, { capture: true, once: true });
        setTimeout(() => window.removeEventListener("click", swallow, { capture: true }), 0);
      }
      press = null;
    };
    const onDown = (e: PointerEvent) => {
      // A finger or mouse on the row takes over from the arrows.
      if (nativeGlide.current) clearTimeout(nativeGlide.current);
      nativeGlide.current = null;
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      stopGlide();
      press = { x: e.clientX, left: el.scrollLeft, moved: false };
      velocity = 0;
      lastX = e.clientX;
      lastT = e.timeStamp;
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    };
    // Images and links would otherwise start the browser's own drag.
    const onDragStart = (e: DragEvent) => e.preventDefault();

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("dragstart", onDragStart);
    window.addEventListener("resize", sync);
    sync();
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("dragstart", onDragStart);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", sync);
      stopGlide();
    };
  }, [glide, sync]);

  const go = (dir: 1 | -1) => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    // One card's width plus the gap.
    const stride = first.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 21);
    const base = frame.current === null && nativeGlide.current === null ? el.scrollLeft : target.current;
    scrollToTarget((Math.round(base / stride) + dir) * stride);
  };

  return (
    <div>
      <div ref={frameRef}>
        <div style={{ marginLeft: -bleed.left, marginRight: -bleed.right }}>
          <ul
            ref={trackRef}
            // Cards snap into place under a finger only: the mouse moves the row in small steps, which snapping would undo.
            // The row clips whatever leaves it, so it is tall enough for a card's shadow to fade out; the controls move back up by the same amount.
            aria-label={`Selected ${label}`}
            className={cn(
              "flex gap-f21 overflow-x-auto overscroll-x-contain pt-f21 pb-f89 [scrollbar-width:none] md:cursor-grab max-md:pointer-coarse:snap-x max-md:pointer-coarse:snap-mandatory [&::-webkit-scrollbar]:hidden",
              dragging && "select-none md:cursor-grabbing [&_*]:pointer-events-none",
            )}
            style={{ paddingLeft: bleed.left, paddingRight: bleed.right, scrollPaddingLeft: bleed.left }}
          >
            {items.map((item) => (
              <li key={item.key} className={cn("shrink-0 snap-start", itemClassName)}>
                {item.node}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative mt-[-55px] flex min-h-11 items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => go(dir)}
                disabled={dir === -1 ? edge.start : edge.end}
                aria-label={`${dir === -1 ? "Previous" : "Next"} ${label}`}
                className="flex h-11 w-11 items-center justify-center rounded-full text-ink ring-1 ring-ink/15 transition-[background-color,color,opacity,box-shadow] duration-300 enabled:hover:bg-ink enabled:hover:text-paper enabled:hover:ring-ink disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy"
              >
                <span className={cn("inline-flex", dir === -1 && "rotate-180")}>
                  <AnimatedIcon icon="arrow-right" size={17} />
                </span>
              </button>
            ))}
          </div>
          <div aria-hidden="true" className="hidden h-[3px] w-28 overflow-hidden rounded-full bg-ink/10 sm:block">
            <div ref={barRef} className="h-full origin-left rounded-full bg-energy [transform:scaleX(0.08)]" />
          </div>
        </div>
        {action}
      </div>
    </div>
  );
}
