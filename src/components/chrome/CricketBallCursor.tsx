"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useFinePointer } from "@/lib/useFinePointer";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Elements that should make the ball "wind up" (grow + halo). */
const INTERACTIVE = 'a, button, [role="button"], summary, label, select, input, textarea, [data-cursor="grab"]';

const BALL_SIZE = 20;
/**
 * The ball's centre sits down-and-right of the true pointer, the way an arrow
 * cursor's body hangs off its tip. Without this the ball covers exactly the
 * word or control you are pointing at — which matters here, because several
 * of the page's jokes only reveal themselves on hover.
 */
const BALL_CENTER = 12;

/** Shouted on click. Cricket scoring, so: mostly runs, occasionally a wicket. */
const SHOUTS = ["FOUR!", "SIX!", "SHOT!", "RUN!", "HOWZAT!"] as const;

type Shout = { id: number; x: number; y: number; text: string };

/** Squashed-leather look: two seam arcs + a specular highlight, drawn once. */
function Ball({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="var(--color-ball)" />
      <circle cx="20" cy="20" r="19" fill="url(#ball-shade)" />
      <path
        d="M9 5.5 C15 13, 15 27, 9 34.5"
        fill="none"
        stroke="#fdf6ec"
        strokeWidth="1.6"
        strokeDasharray="2.4 2.6"
        strokeLinecap="round"
      />
      <path
        d="M31 5.5 C25 13, 25 27, 31 34.5"
        fill="none"
        stroke="#fdf6ec"
        strokeWidth="1.6"
        strokeDasharray="2.4 2.6"
        strokeLinecap="round"
      />
      <ellipse cx="13.5" cy="12" rx="5" ry="3.4" fill="#fff" opacity="0.28" transform="rotate(-32 13.5 12)" />
      <defs>
        <radialGradient id="ball-shade" cx="32%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="55%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.35" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** One dot of the trail: each rides a slightly looser spring, so they string out behind the ball. */
const TRAIL = [
  { stiffness: 340, damping: 34, size: 8, opacity: 0.42 },
  { stiffness: 220, damping: 30, size: 6, opacity: 0.28 },
  { stiffness: 150, damping: 26, size: 4.5, opacity: 0.16 },
];

function TrailDot({
  x,
  y,
  stiffness,
  damping,
  size,
  opacity,
  visible,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  stiffness: number;
  damping: number;
  size: number;
  opacity: number;
  visible: boolean;
}) {
  const dx = useSpring(x, { stiffness, damping, mass: 0.6 });
  const dy = useSpring(y, { stiffness, damping, mass: 0.6 });
  return (
    <motion.div
      style={{ x: dx, y: dy }}
      animate={{ opacity: visible ? opacity : 0 }}
      transition={{ duration: 0.25 }}
      className="absolute top-0 left-0"
    >
      <div
        className="rounded-full bg-ball blur-[0.5px]"
        style={{
          width: size,
          height: size,
          transform: `translate(${BALL_CENTER - size / 2}px, ${BALL_CENTER - size / 2}px)`,
        }}
      />
    </motion.div>
  );
}

export function CricketBallCursor() {
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  // A coarse pointer has no cursor to replace, and a reduced-motion reader
  // shouldn't be chased around the page by a spinning object.
  const enabled = finePointer && !reducedMotion;
  const [visible, setVisible] = useState(false);
  const [hot, setHot] = useState(false);
  const [shouts, setShouts] = useState<Shout[]>([]);

  // Raw pointer position; the ball itself rides a stiff spring and the trail a
  // looser one, which is what reads as "the ball has weight".
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ballX = useSpring(x, { stiffness: 900, damping: 45, mass: 0.35 });
  const ballY = useSpring(y, { stiffness: 900, damping: 45, mass: 0.35 });
  const trailX = useSpring(x, { stiffness: 150, damping: 24, mass: 0.7 });
  const trailY = useSpring(y, { stiffness: 150, damping: 24, mass: 0.7 });
  // The glow stretches along the direction of travel, more the faster you move.
  const trailVX = useVelocity(trailX);
  const trailVY = useVelocity(trailY);
  const trailAngle = useTransform(() => (Math.atan2(trailVY.get(), trailVX.get()) * 180) / Math.PI);
  const trailSpeed = useTransform(() => Math.hypot(trailVX.get(), trailVY.get()));
  const trailStretch = useTransform(trailSpeed, [0, 2000], [1, 2.1], { clamp: true });
  const trailSquash = useTransform(trailSpeed, [0, 2000], [1, 0.7], { clamp: true });

  // Rotation accumulates with distance travelled, so the seam rolls at a rate
  // that matches how fast you're actually flicking the pointer around.
  const spin = useMotionValue(0);
  const spinSpring = useSpring(spin, { stiffness: 120, damping: 20 });
  const last = useRef<{ x: number; y: number } | null>(null);
  const shoutId = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("ball-cursor");
    return () => document.documentElement.classList.remove("ball-cursor");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const prev = last.current;
      if (prev) {
        const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
        // ~1 full revolution per 60px of travel, signed by horizontal direction.
        spin.set(spin.get() + dist * 6 * (e.clientX >= prev.x ? 1 : -1));
      }
      last.current = { x: e.clientX, y: e.clientY };

      const target = e.target as Element | null;
      setHot(Boolean(target?.closest?.(INTERACTIVE)));
    };

    const onDown = (e: PointerEvent) => {
      const id = shoutId.current++;
      const text = SHOUTS[Math.floor(Math.random() * SHOUTS.length)];
      // Cap the stack: rapid-fire clicking should feel lively, not turn into
      // an unreadable pile of overlapping words.
      setShouts((s) => [...s.slice(-2), { id, x: e.clientX, y: e.clientY, text }]);
      setTimeout(() => setShouts((s) => s.filter((item) => item.id !== id)), 750);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    window.addEventListener("blur", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled, spin, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      {/* Swing trail — the ball's shadow through the air, lagging behind it. */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="absolute top-0 left-0"
      >
        <div
          className="transition-[width,height,transform] duration-300 ease-out"
          style={{
            width: hot ? 34 : 22,
            height: hot ? 34 : 22,
            transform: `translate(${BALL_CENTER - (hot ? 34 : 22) / 2}px, ${BALL_CENTER - (hot ? 34 : 22) / 2}px)`,
          }}
        >
          <motion.div
            style={{ rotate: trailAngle, scaleX: trailStretch, scaleY: trailSquash }}
            className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.32),rgba(200,16,46,0.12)_55%,transparent_72%)] blur-[5px]"
          />
        </div>
      </motion.div>

      {TRAIL.map((d, i) => (
        <TrailDot key={TRAIL.length - i} x={x} y={y} visible={visible} {...d} />
      )).reverse()}

      {/* The ball. */}
      <motion.div
        style={{ x: ballX, y: ballY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        className="absolute top-0 left-0"
      >
        {/* Plain wrapper carries the hotspot offset so Framer keeps sole
            ownership of the transform on the scaling element below it. */}
        <div style={{ transform: `translate(${BALL_CENTER - BALL_SIZE / 2}px, ${BALL_CENTER - BALL_SIZE / 2}px)` }}>
          <motion.div
            animate={{ scale: hot ? 1.45 : 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
          >
            {/* Fielding ring: only appears over things you can actually hit. */}
            <AnimatePresence>
              {hot && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="absolute top-1/2 left-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ball/50"
                />
              )}
            </AnimatePresence>
            <motion.div style={{ rotate: spinSpring }} className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]">
              <Ball size={BALL_SIZE} />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Click = contact off the middle of the bat. */}
      <AnimatePresence>
        {shouts.map((shout) => (
          <div key={shout.id} className="absolute top-0 left-0" style={{ transform: `translate(${shout.x}px, ${shout.y}px)` }}>
            <motion.span
              initial={{ opacity: 0.9, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 block h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ball/70"
            />
            <motion.span
              initial={{ opacity: 0, y: 0, scale: 0.7 }}
              animate={{ opacity: [0, 1, 1, 0], y: -34, scale: 1 }}
              transition={{ duration: 0.72, ease: "easeOut", times: [0, 0.15, 0.6, 1] }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rotate-[-6deg] font-display text-sm font-bold tracking-widest text-ball uppercase whitespace-nowrap"
            >
              {shout.text}
            </motion.span>
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
