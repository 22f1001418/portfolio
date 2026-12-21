"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { sections } from "@/lib/sections";

/** The menu tab for what's on screen: the last section whose top has passed the middle of the window. */
export function useActiveTab(): string | null {
  const pathname = usePathname();
  const [tab, setTab] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    let tops: { tab: string; top: number }[] = [];
    let end = 0;
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.5;
      let current: string = sections[0].tab;
      for (const s of tops) if (s.top <= line) current = s.tab;
      setTab(window.scrollY >= end - 4 ? sections[sections.length - 1].tab : current);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    // Where each section starts is measured when the page changes size, not on every scroll.
    const measure = () => {
      end = document.documentElement.scrollHeight - window.innerHeight;
      tops = sections.flatMap((s) => {
        const el = document.getElementById(s.id);
        return el ? [{ tab: s.tab, top: el.getBoundingClientRect().top + window.scrollY }] : [];
      });
      queue();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", measure);
    };
  }, [pathname]);

  // Off the home page there are no sections to track: /works is the Work tab.
  if (pathname === "/works") return "work";
  return pathname === "/" ? tab : null;
}
