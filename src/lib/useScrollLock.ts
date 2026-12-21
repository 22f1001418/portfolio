"use client";

import { useLenis } from "lenis/react";
import { useEffect } from "react";

/** Holds the page still while something is open over it. */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!locked) return;
    lenis?.stop();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      lenis?.start();
      root.style.overflow = prevOverflow;
    };
  }, [locked, lenis]);
}
