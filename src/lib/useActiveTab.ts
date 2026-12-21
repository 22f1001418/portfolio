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
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.5;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      let current: string = sections[0].tab;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.tab;
      }
      setTab(atEnd ? sections[sections.length - 1].tab : current);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);

  // Off the home page there are no sections to track: /works is the Work tab.
  if (pathname === "/works") return "work";
  return pathname === "/" ? tab : null;
}
