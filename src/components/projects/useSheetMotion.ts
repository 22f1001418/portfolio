"use client";

import { usePresence } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { CLOSE, OPEN } from "@/lib/openMotion";

const bezier = (ease: readonly number[]) => `cubic-bezier(${ease.join(",")})`;

/** Where the sheet starts from and ends at: over the card that opened it, below the screen, or just under its place. */
function away(sheet: HTMLElement, opener: HTMLElement | null, popup: boolean): Keyframe {
  if (!popup) return { transform: "translateY(100%)" };
  const card = opener?.isConnected ? (opener.closest("article") ?? opener).getBoundingClientRect() : null;
  const seen = card && card.width > 0 && card.bottom > 0 && card.top < innerHeight && card.right > 0 && card.left < innerWidth;
  if (!seen) return { transform: "translateY(34px) scale(0.97)", opacity: 0 };
  // Offsets ignore any movement still running, so closing halfway through opening lands in the right place too.
  const left = (innerWidth - sheet.offsetWidth) / 2;
  const top = (innerHeight - sheet.offsetHeight) / 2;
  const scale = card.width / sheet.offsetWidth;
  return { transform: `translate(${card.left - left}px, ${card.top - top}px) scale(${scale})`, opacity: 0 };
}

/**
 * Opens and closes the project sheet. With a mouse it is a pop-up that grows out of its card and goes back into it; on a
 * phone it is a drawer from the bottom edge. The browser runs both, so they stay smooth while the page is busy.
 */
export function useSheetMotion(ref: RefObject<HTMLElement | null>, opener: HTMLElement | null, popup: boolean) {
  const [isPresent, safeToRemove] = usePresence();
  const how = useRef({ opener, popup });
  useEffect(() => {
    how.current = { opener, popup };
  }, [opener, popup]);

  useLayoutEffect(() => {
    const sheet = ref.current;
    if (!sheet || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = away(sheet, opener, popup);
    const grow = sheet.animate(
      // Solid by a third of the way, so what you see growing is the project, not a ghost of it.
      popup ? [from, { opacity: 1, offset: 0.35 }, { transform: "none", opacity: 1 }] : [from, { transform: "none" }],
      { duration: OPEN.duration * 1000, easing: bezier(OPEN.ease), fill: "backwards" },
    );
    return () => grow.cancel();
    // Only on arrival: the sheet does not re-open because the window changed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isPresent) return;
    const sheet = ref.current;
    if (!sheet || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      safeToRemove();
      return;
    }
    const to = away(sheet, how.current.opener, how.current.popup);
    const now = getComputedStyle(sheet);
    const start = { transform: now.transform, opacity: now.opacity };
    const shrink = sheet.animate(
      how.current.popup ? [start, { opacity: 1, offset: 0.6 }, to] : [start, to],
      { duration: CLOSE.duration * 1000, easing: bezier(CLOSE.ease), fill: "forwards" },
    );
    shrink.finished.then(safeToRemove, () => {});
  }, [isPresent, safeToRemove, ref]);
}
