"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

/** Closes the IIT Madras section. */
export function StudentToTA() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="border-t border-ink/10 pt-8">
      <p className="font-display text-xl leading-snug font-bold text-ink md:text-2xl">
        Joined IIT Madras to learn Data Science.
        <br />
        Somehow ended up explaining Data Science.
      </p>

      <p className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs tracking-widest text-ink-muted uppercase">
        <span>student</span>
        <span aria-hidden="true" className="text-data">
          →
        </span>
        <span>TA</span>
        <span aria-hidden="true" className="text-data">
          →
        </span>
        <button
          type="button"
          onMouseEnter={() => setRevealed(true)}
          onMouseLeave={() => setRevealed(false)}
          onFocus={() => setRevealed(true)}
          onBlur={() => setRevealed(false)}
          // Opens, never toggles: a tap fires mouseenter *then* click, so a toggle here would cancel itself out and…
          onClick={() => setRevealed(true)}
          aria-expanded={revealed}
          className="relative rounded-sm border-b border-dashed border-ink/40 px-0.5 text-ink transition-colors hover:text-data focus-visible:text-data focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-data"
        >
          ???
        </button>
      </p>

      <div className="mt-3 h-5">
        <AnimatePresence>
          {revealed && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="font-body text-sm text-ink-muted italic"
            >
              Still figuring that part out.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
