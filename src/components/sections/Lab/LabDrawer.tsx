"use client";

import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { useRef } from "react";
import { X } from "@/components/animate-ui/icons/x";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { LabScreen } from "@/components/sections/Lab/LabCard";
import { cn } from "@/lib/cn";
import { useModalFocus } from "@/lib/useModalFocus";
import type { LabEntry } from "@/types/content";

const EASE = [0.22, 1, 0.36, 1] as const;
const ROUND =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink ring-1 ring-ink/15 transition-[background-color,color,box-shadow] duration-300 hover:bg-ink hover:text-paper hover:ring-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy";
const QUIET =
  "rounded py-2 font-body text-[15px] font-semibold text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy";

/** One lab, briefly: slides up from the bottom edge, drags back down to close. Arrows skip to the next one in place. */
export function LabDrawer({
  entry,
  direction,
  position,
  onSkip,
  onClose,
  onWriteUp,
}: {
  entry: LabEntry;
  /** Which way the last skip went, so the content slides with it. */
  direction: 1 | -1;
  position: { index: number; total: number };
  onSkip: (direction: 1 | -1) => void;
  onClose: () => void;
  onWriteUp: (slug: string) => void;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drag = useDragControls();
  useModalFocus(sheetRef, closeRef, onClose);

  const main = entry.live
    ? { href: entry.live, label: entry.group === "notes" ? "Open notes" : "Open lab" }
    : { href: entry.repo, label: "Source code" };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
      />

      <motion.div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lab-drawer-title"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%", transition: { duration: 0.32, ease: [0.4, 0, 1, 1] } }}
        transition={{ type: "spring", stiffness: 260, damping: 32, mass: 0.9 }}
        drag="y"
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 110 || info.velocity.y > 600) onClose();
        }}
        // The strip below the sheet keeps the spring's overshoot from showing the page.
        className="relative w-full max-w-[1000px] rounded-t-[28px] bg-paper text-ink shadow-[0_-30px_80px_-30px_rgba(13,23,48,0.5)] after:absolute after:inset-x-0 after:top-full after:h-20 after:bg-paper md:rounded-t-[34px]"
      >
        <div
          onPointerDown={(e) => drag.start(e)}
          className="flex cursor-grab touch-none justify-center pt-3 pb-2 active:cursor-grabbing"
        >
          <span aria-hidden="true" className="h-1.5 w-12 rounded-full bg-ink/15" />
        </div>

        <div data-lenis-prevent className="max-h-[calc(92dvh-26px)] overflow-x-hidden overflow-y-auto overscroll-contain px-5 pb-f21 sm:px-f34 sm:pb-f34">
          <div className="flex items-center justify-end gap-2 pb-4">
            <p className="mr-auto font-mono text-meta text-ink-muted">
              {position.index + 1} of {position.total}
            </p>
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => onSkip(dir)}
                aria-label={dir === 1 ? "Next lab" : "Previous lab"}
                className={ROUND}
              >
                <span className={cn("inline-flex", dir === -1 && "rotate-180")}>
                  <AnimatedIcon icon="arrow-right" size={17} playOnView={false} />
                </span>
              </button>
            ))}
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close lab" className={ROUND}>
              <X size={18} animateOnHover />
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={entry.title}
              custom={direction}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 28 }),
                rest: { opacity: 1, x: 0 },
                leave: (d: number) => ({ opacity: 0, x: d * -20, transition: { duration: 0.14 } }),
              }}
              initial="enter"
              animate="rest"
              exit="leave"
              transition={{ duration: 0.35, ease: EASE }}
              className="grid items-center gap-f21 md:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] md:gap-f34"
            >
              <div className="relative aspect-golden overflow-hidden rounded-2xl bg-mist ring-1 ring-ink/10">
                <LabScreen entry={entry} sizes="(min-width: 768px) 560px, 92vw" />
              </div>

              <div aria-live="polite">
                <h2
                  id="lab-drawer-title"
                  className="font-display text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.035em] text-balance sm:text-sub"
                >
                  {entry.title}
                </h2>
                <p className="mt-f13 font-body text-base leading-relaxed text-ink-muted">{entry.note}</p>
                {entry.session ? (
                  <p className="mt-2 font-mono text-meta text-ink-muted">{entry.session}</p>
                ) : null}

                <div className="mt-f21 flex flex-wrap items-center gap-x-5 gap-y-1">
                  <IconHoverGroup
                    as="a"
                    href={main.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-energy px-5 font-body text-[15px] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pitch"
                  >
                    {main.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <AnimatedIcon icon="external-link" size={15} playOnView={false} />
                  </IconHoverGroup>
                  {entry.extra?.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={QUIET}>
                      {l.label}
                    </a>
                  ))}
                  {entry.slug ? (
                    <button type="button" onClick={() => onWriteUp(entry.slug!)} className={QUIET}>
                      Write-up
                    </button>
                  ) : null}
                  {entry.live ? (
                    <a href={entry.repo} target="_blank" rel="noopener noreferrer" className={QUIET}>
                      Source code
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
