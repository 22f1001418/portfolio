"use client";

import { useEffect, useRef, useState } from "react";

/** The real sequence, in the order it usually happens. */
const ERRORS = [
  "403 AccessDeniedException",
  "ModuleNotFoundError",
  "dependency conflict",
  "CI failed",
  "works locally ¯\\_(ツ)_/¯",
  "✓ All tests passed",
] as const;

const STEP_MS = 700;

export function DevProcessJoke() {
  // -1 is the resting state: the line reads "It did not work."
  const [step, setStep] = useState(-1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    if (timer.current) return;
    setStep(0);
    timer.current = setInterval(() => {
      setStep((s) => {
        // Park on "All tests passed" rather than looping — the punchline is
        // that it eventually works, and a loop would undercut it.
        if (s >= ERRORS.length - 1) {
          if (timer.current) clearInterval(timer.current);
          timer.current = null;
          return s;
        }
        return s + 1;
      });
    }, STEP_MS);
  };

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setStep(-1);
  };

  useEffect(() => () => void (timer.current && clearInterval(timer.current)), []);

  const resolved = step === ERRORS.length - 1;

  return (
    <div className="rounded-2xl border border-ink/10 bg-mist/50 p-8">
      <p className="mb-3 font-body text-sm font-semibold text-ink-muted">
        My development process
      </p>

      <p className="font-display text-xl font-bold text-ink md:text-2xl">
        &ldquo;This should work.&rdquo;
      </p>

      <p className="mt-3 font-body text-lg text-ink-muted italic">
        Narrator:{" "}
        <button
          type="button"
          onMouseEnter={start}
          onMouseLeave={stop}
          onFocus={start}
          onBlur={stop}
          // start() is idempotent, so this is safe after the mouseenter that
          // precedes a tap — a toggle here would abort the sequence instead.
          onClick={start}
          className="rounded-sm border-b border-dashed border-ink/30 not-italic focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-data"
        >
          {/* Static text for assistive tech; the cycling is the visual gag. */}
          <span className="sr-only">It did not work.</span>
          <span
            aria-hidden="true"
            className={
              step === -1
                ? "font-body italic"
                : resolved
                  ? "font-mono text-sm text-pitch"
                  : "font-mono text-sm text-ball"
            }
          >
            {step === -1 ? "It did not work." : ERRORS[step]}
          </span>
        </button>
      </p>

      <p className="mt-6 font-mono text-[11px] tracking-wide text-ink-muted/70">
        eventually, it did.
      </p>
    </div>
  );
}
