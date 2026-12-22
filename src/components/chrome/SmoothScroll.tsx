"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { useFinePointer } from "@/lib/useFinePointer";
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
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Glide to a section, or to the top. Touch screens use their own smooth scroll, which never waits for scripts. */
export function useGlideTo() {
  const lenis = useLenis();
  const mouse = useFinePointer();
  return useCallback(
    (target: HTMLElement | 0) => {
      if (lenis && mouse) lenis.scrollTo(target, { offset: target ? -24 : 0, duration: 1.6, easing: easeInOut });
      else if (target) target.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [lenis, mouse],
  );
}

/** Lenis smooths the mouse wheel. On touch it has nothing to do, so its every-frame loop stays off and the phone can rest. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const mouse = useFinePointer();
  return (
    <ReactLenis
      root
      options={{
        // Lower glides for longer, but then the page trails the wheel: at 0.075 one notch took a second to settle.
        lerp: 0.12,
        wheelMultiplier: 1,
        autoRaf: mouse,
        smoothWheel: mouse,
        syncTouch: false,
        anchors: mouse && { offset: -24, duration: 1.6, easing: easeInOut },
        respectReducedMotion: true,
      }}
    >
      <StartOfPage />
      {children}
    </ReactLenis>
  );
}
