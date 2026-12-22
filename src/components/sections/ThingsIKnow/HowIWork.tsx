"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatedIcon, type IconName } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";

/** Stops take turns in the site's blue, saffron and slate. Until the ball gets there, a stop is only a pale outline. */
const LOOKS = [
  { colour: "var(--color-data)", inBall: "text-paper", passed: "text-data" },
  { colour: "var(--color-energy)", inBall: "text-ink", passed: "text-sunset" },
  { colour: "var(--color-ink-muted)", inBall: "text-paper", passed: "text-ink-muted" },
];
const look = (i: number) => LOOKS[i % LOOKS.length];

/** Whether the words share one row (laptops) or stack (phones and tablets). */
const isRow = (list: Element) => {
  const [first, second] = [...list.children] as HTMLElement[];
  return first.offsetTop === second.offsetTop;
};

/** The ball and the line behind it move together. CSS transitions only: no script runs from frame to frame. */
const GLIDE = "transition-[transform,scale,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Six words on one line, and a ball that lights the one you are on.
 * Laptops: the line runs across, and the ball waits on the first until you hover another.
 * Phones and tablets: the line runs down, and the ball moves along it as you scroll.
 */
export function HowIWork({ traits }: { traits: { label: string; body: string; icon: IconName }[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    // Both held here: the observer can fire once more after React has cleared the refs.
    const list = listRef.current!;
    const ball = ballRef.current!;
    const place = () => {
      const { offsetLeft, offsetTop } = list.children[at] as HTMLElement;
      ball.style.transform = `translate(${offsetLeft}px, ${offsetTop}px)`;
    };
    // Places it now, and again whenever the layout changes width.
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => ro.disconnect();
  }, [at]);

  // Stacked: the ball sits on the last word above the reading line, 60% down the screen.
  useEffect(() => {
    const list = listRef.current!;
    const above = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? above.add(e.target) : above.delete(e.target)));
        if (!isRow(list)) setAt(Math.max(0, above.size - 1));
      },
      { rootMargin: "9999px 0px -40% 0px" },
    );
    [...list.children].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative isolate" style={{ "--ball": look(at).colour } as CSSProperties}>
      <span
        ref={ballRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 left-0 z-20 h-11 w-11 rounded-full bg-(--ball) shadow-[0_0_0_6px_color-mix(in_oklab,var(--ball)_18%,transparent)]",
          GLIDE,
        )}
      />

      <ul ref={listRef} className="flex flex-col gap-f21 lg:grid lg:grid-cols-[repeat(4,1fr)_1.5fr_1.25fr] lg:gap-0">
        {traits.map((trait, i) => {
          const reached = i <= at;
          return (
            <li
              key={trait.label}
              onClick={() => setAt(i)}
              onPointerEnter={(e) => isRow(e.currentTarget.parentElement!) && setAt(i)}
              className="relative flex gap-4 lg:flex-col lg:gap-f13 lg:pr-f21"
            >
              {i < traits.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-[22px] left-[21px] h-[calc(100%+21px)] w-0.5 bg-ink/10 lg:top-[21px] lg:left-[22px] lg:h-0.5 lg:w-full"
                >
                  <span
                    className={cn(
                      "absolute inset-0 origin-top lg:origin-left",
                      GLIDE,
                      i < at ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100",
                    )}
                    style={{ backgroundColor: look(i).colour }}
                  />
                </span>
              )}
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                <span
                  className="absolute inset-0 z-10 rounded-full border-2 bg-paper transition-colors duration-500"
                  style={{ borderColor: reached ? look(i).colour : "color-mix(in oklab, var(--color-ink) 15%, var(--color-paper))" }}
                />
                <AnimatedIcon
                  icon={trait.icon}
                  size={20}
                  active={i === at}
                  className={cn(
                    "relative z-30 transition-colors duration-300",
                    i === at ? look(i).inBall : reached ? look(i).passed : "text-ink/35",
                  )}
                />
              </span>
              <div>
                <h4
                  className={cn(
                    "mb-1 font-display text-lg leading-snug font-semibold transition-colors duration-300",
                    reached ? "text-ink" : "text-ink-muted",
                  )}
                >
                  {trait.label}
                </h4>
                <p
                  className={cn(
                    "font-body text-[15px] leading-normal text-pretty transition-colors duration-500",
                    i === at ? "text-ink" : "text-ink-muted",
                  )}
                >
                  {trait.body}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
