"use client";

import { useState, type CSSProperties } from "react";

const COLORS = [
  "var(--color-ball)",
  "var(--color-energy)",
  "var(--color-data)",
  "var(--color-pitch)",
  "var(--color-sunset)",
];

type Piece = {
  x: number;
  y: number;
  rotate: number;
  color: string;
  w: number;
  h: number;
  delay: number;
  duration: number;
};

/** A one-shot burst of paper from the centre of its positioned parent. CSS moves the pieces, so it never holds up a scroll. */
export function Confetti({
  count = 44,
  spread = 1,
  fall = 1,
}: {
  count?: number;
  /** Scales how far pieces fly — 1 is a full-screen burst. */
  spread?: number;
  /** Scales the downward drift; 0 keeps the burst centred, negative lifts it. */
  fall?: number;
}) {
  const [pieces] = useState<Piece[]>(() =>
    Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = (120 + Math.random() * 260) * spread;
      return {
        x: Math.cos(angle) * distance,
        // Bias downward a touch so it falls like confetti rather than hanging.
        y: Math.sin(angle) * distance + (120 + Math.random() * 80) * fall,
        rotate: (Math.random() - 0.5) * 900,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        w: 5 + Math.random() * 6,
        h: 9 + Math.random() * 10,
        delay: Math.random() * 0.18,
        duration: 1.1 + Math.random() * 0.9,
      };
    }),
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
      {pieces.map((piece, i) => (
        <span
          key={i}
          style={
            {
              "--to": `translate(${piece.x}px, ${piece.y}px) rotate(${piece.rotate}deg) scale(0.8)`,
              animationDuration: `${piece.duration}s`,
              animationDelay: `${piece.delay}s`,
              width: piece.w,
              height: piece.h,
              backgroundColor: piece.color,
              borderRadius: 1.5,
            } as CSSProperties
          }
          className="confetti absolute top-1/2 left-1/2 block"
        />
      ))}
    </div>
  );
}
