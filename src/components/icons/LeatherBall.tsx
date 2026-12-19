import { useId } from "react";

/** Red leather, a lit side, and the stitched seam. */
export function LeatherBall({ size }: { size: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="34%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#f04a5e" />
          <stop offset="50%" stopColor="#c8102e" />
          <stop offset="100%" stopColor="#6e0818" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill={`url(#${id})`} />
      <path d="M11 3.4 C19 11, 19 29, 11 36.6" fill="none" stroke="#fff3e3" strokeWidth="1.1" opacity="0.9" />
      <path d="M15 2.2 C23 10.5, 23 29.5, 15 37.8" fill="none" stroke="#fff3e3" strokeWidth="1.1" opacity="0.9" />
      <path
        d="M13 2.8 C21 10.8, 21 29.2, 13 37.2"
        fill="none"
        stroke="#fff3e3"
        strokeWidth="3.4"
        strokeDasharray="1 2.6"
        opacity="0.7"
      />
      <ellipse cx="12" cy="11" rx="5.5" ry="3" fill="#fff" opacity="0.22" transform="rotate(-35 12 11)" />
    </svg>
  );
}
