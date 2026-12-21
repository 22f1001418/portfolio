"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import "lenis/dist/lenis.css";

/**
 * A new page starts at its top, or at the section its hash names. Without this, a glide still running when a link is
 * clicked carries on toward its old position, which on a shorter page is the footer. Back and forward keep their place.
 */
function StartOfPage() {
  const pathname = usePathname();
  const lenis = useLenis();
  const last = useRef(pathname);
  const viaHistory = useRef(false);

  useEffect(() => {
    const onPop = () => {
      viaHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    const restored = viaHistory.current;
    viaHistory.current = false;
    if (!lenis) return;
    lenis.resize();
    if (restored) {
      // The browser has put the page back where it was: stop the old glide there.
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      return;
    }
    const section = document.getElementById(window.location.hash.slice(1));
    lenis.scrollTo(section ?? 0, { immediate: true, force: true, offset: section ? -24 : 0 });
  }, [pathname, lenis]);

  return null;
}

/** Eases away and settles gently, for jumps to a section. */
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Lenis smooth scrolling for the whole page. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        // Lower glides for longer, but below this the page visibly trails the wheel.
        lerp: 0.075,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -24, duration: 1.6, easing: easeInOut },
        respectReducedMotion: true,
      }}
    >
      <StartOfPage />
      {children}
    </ReactLenis>
  );
}
