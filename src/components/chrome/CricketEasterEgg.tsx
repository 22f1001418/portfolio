"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CricketHelmet } from "@/components/animate-ui/icons/cricket";
import { EIGHTEEN_EVENT } from "@/lib/eighteen";

const TARGET = "18";

/** Helmet off to the crowd — small, ~1s, no confetti. */
function BatRaise() {
  return (
    <span className="inline-flex text-energy">
      <CricketHelmet size={30} animate />
    </span>
  );
}

export function CricketEasterEgg() {
  const [visible, setVisible] = useState(false);
  const bufferRef = useRef("");
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const trigger = () => {
      setVisible(true);
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
      dismissTimer.current = setTimeout(() => setVisible(false), 4200);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;

      bufferRef.current = (bufferRef.current + e.key).slice(-TARGET.length);
      if (bufferRef.current === TARGET) trigger();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(EIGHTEEN_EVENT, trigger);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(EIGHTEEN_EVENT, trigger);
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="fixed bottom-6 left-1/2 z-[90] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-4 rounded-2xl border border-data/40 bg-ink px-6 py-4 text-paper shadow-lg"
        >
          <BatRaise />
          <div>
            <p className="font-display text-sm font-bold tracking-wide uppercase">
              You found the 18 easter egg.
            </p>
            <p className="mt-0.5 font-body text-sm text-paper/70">Okay. We can be friends.</p>
            <p className="mt-2 font-mono text-[10px] tracking-widest text-energy uppercase">
              +18 respect
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
