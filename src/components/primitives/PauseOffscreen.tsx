"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

/** A box whose looping CSS animations stop while it is off screen, so they cost nothing while you read something else. */
export function PauseOffscreen(props: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => el.toggleAttribute("data-offscreen", !entry.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} {...props} />;
}
