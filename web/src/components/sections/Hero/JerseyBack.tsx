"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { celebrateEighteen } from "@/lib/eighteen";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * The back of India's 2025 adidas ODI shirt.
 *
 * The kit's identifying features, all present here: true-blue body, a polo
 * collar, the tricolour ombre shoulder panels carrying three white stripes,
 * and the cut-&-sew navy panels down the flanks and outer sleeves. Colours are
 * sampled from a photograph of the shirt, not eyeballed.
 *
 * Kit colours stay local rather than going into @theme on purpose — they
 * belong to the shirt, and tokenising them would invite kit blue into other
 * components where it would collide with --color-data.
 */

const KIT = {
  blue: "#0850c4",
  blueLift: "#1a63d8",
  blueDeep: "#033a9e",
  navy: "#052a86",
  navyDeep: "#04226e",
  collar: "#023dad",
  collarLift: "#0a4cc4",
  saffron: "#ff8f3f",
  green: "#3fae74",
  white: "#ffffff",
  red: "#f0575c",
} as const;

const TILT = 8;

// ── Geometry ───────────────────────────────────────────────────────────────
// Set-in sleeves: the body's armhole edge and the sleeve's head are the same
// curve, so the two pieces meet on a seam instead of overlapping.
const BODY =
  "M162,50 C180,78 220,78 238,50 L296,72 C306,110 302,146 286,170 C294,230 298,290 296,348 C240,362 160,362 104,348 C102,290 106,230 114,170 C98,146 94,110 104,72 Z";
const SLEEVE_R =
  "M296,72 C340,88 366,130 376,180 L378,200 C360,220 322,222 300,208 C292,200 284,188 286,170 C302,146 306,110 296,72 Z";
const SLEEVE_L =
  "M104,72 C60,88 34,130 24,180 L22,200 C40,220 78,222 100,208 C108,200 116,188 114,170 C98,146 94,110 104,72 Z";

/** The tricolour ombre yoke and its three stripes, in shirt coordinates. */
function ShoulderArt() {
  return (
    <>
      <g transform="rotate(28 238 56)">
        <rect x="234" y="30" width="170" height="52" fill="url(#g-ombre)" />
        <g fill={KIT.white}>
          <rect x="234" y="36" width="170" height="6" />
          <rect x="234" y="50" width="170" height="6" />
          <rect x="234" y="64" width="170" height="6" />
        </g>
      </g>
      <g transform="rotate(-28 162 56)">
        <rect x="-8" y="30" width="170" height="52" fill="url(#g-ombre)" />
        <g fill={KIT.white}>
          <rect x="-8" y="36" width="170" height="6" />
          <rect x="-8" y="50" width="170" height="6" />
          <rect x="-8" y="64" width="170" height="6" />
        </g>
      </g>
    </>
  );
}

export function JerseyBack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18 });
  const sy = useSpring(py, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-TILT, TILT]);
  const rotateX = useTransform(sy, [-1, 1], [TILT, -TILT]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    px.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    py.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className="relative flex h-[340px] w-full items-center justify-center md:h-[440px]"
      style={{ perspective: 1100 }}
    >
      <motion.svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="The back of an India ODI cricket shirt, name Maheshwari over the number 18"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="h-full w-auto"
      >
        <defs>
          {/* Jacquard base: the fine broken-rib knit visible across the shirt. */}
          <pattern id="jacquard" width="6" height="10" patternUnits="userSpaceOnUse">
            <rect width="6" height="10" fill="none" />
            <line x1="1.5" y1="1" x2="1.5" y2="5" stroke="#fff" strokeOpacity="0.10" strokeWidth="1.6" />
            <line x1="4.5" y1="6" x2="4.5" y2="10" stroke="#000" strokeOpacity="0.07" strokeWidth="1.6" />
          </pattern>

          {/* Cloth noise, kept very low — enough to kill the vector flatness. */}
          <filter id="cloth" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="n" />
            <feColorMatrix in="n" type="saturate" values="0" result="ng" />
            <feComponentTransfer in="ng" result="na">
              <feFuncA type="linear" slope="0.16" intercept="0" />
            </feComponentTransfer>
            <feComposite in="na" in2="SourceGraphic" operator="in" result="grain" />
            <feBlend in="SourceGraphic" in2="grain" mode="overlay" />
          </filter>

          <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="softer" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="cast" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="6" dy="14" stdDeviation="12" floodColor="#17181c" floodOpacity="0.22" />
          </filter>

          {/* Body: light falls from the upper left, so the far flank and the hem
              sit deeper than the shoulder blades. */}
          <linearGradient id="g-body" x1="0.12" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={KIT.blueLift} />
            <stop offset="42%" stopColor={KIT.blue} />
            <stop offset="100%" stopColor={KIT.blueDeep} />
          </linearGradient>
          <radialGradient id="g-sheen" cx="0.36" cy="0.24" r="0.62">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="g-panel" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor={KIT.navy} />
            <stop offset="100%" stopColor={KIT.navyDeep} />
          </linearGradient>
          <linearGradient id="g-collar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={KIT.collarLift} />
            <stop offset="100%" stopColor={KIT.collar} />
          </linearGradient>

          {/* Shoulder ombre: saffron at the neck, through white, to green at the
              outer edge — the run of the gradient is across the panel, while the
              three stripes run along it. */}
          <linearGradient id="g-ombre" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={KIT.saffron} />
            <stop offset="30%" stopColor="#ff9a4a" />
            <stop offset="50%" stopColor={KIT.white} />
            <stop offset="70%" stopColor="#5cbf90" />
            <stop offset="100%" stopColor={KIT.green} />
          </linearGradient>

          <clipPath id="c-body">
            <path d={BODY} />
          </clipPath>
          <clipPath id="c-sl">
            <path d={SLEEVE_L} />
          </clipPath>
          <clipPath id="c-sr">
            <path d={SLEEVE_R} />
          </clipPath>
        </defs>

        <g filter="url(#cast)">
          {/* ── Sleeves ── */}
          <path d={SLEEVE_L} fill="url(#g-body)" />
          <path d={SLEEVE_R} fill="url(#g-body)" />
          <g clipPath="url(#c-sl)">
            <path d={SLEEVE_L} fill="url(#jacquard)" />
            {/* Outer-sleeve cut & sew panel. */}
            <path d="M70,96 C42,130 26,170 24,214 L0,214 L0,86 Z" fill="url(#g-panel)" />
          </g>
          <g clipPath="url(#c-sr)">
            <path d={SLEEVE_R} fill="url(#jacquard)" />
            <path d="M330,96 C358,130 374,170 376,214 L400,214 L400,86 Z" fill="url(#g-panel)" />
          </g>

          {/* ── Body ── */}
          <path d={BODY} fill="url(#g-body)" />
          <g clipPath="url(#c-body)">
            <path d={BODY} fill="url(#jacquard)" />
            {/* Flank panels: the curved cut & sew seam running armpit to hem. */}
            <path
              d="M114,170 C106,230 102,290 104,348 L142,353 C136,290 138,232 146,176 Z"
              fill="url(#g-panel)"
            />
            <path
              d="M286,170 C294,230 298,290 296,348 L258,353 C264,290 262,232 254,176 Z"
              fill="url(#g-panel)"
            />
            <path d={BODY} fill="url(#g-sheen)" />
          </g>

          {/* ── Seams ── */}
          <g fill="none" stroke="#001a52" strokeOpacity="0.32" strokeWidth="1.4">
            <path d="M296,72 C306,110 302,146 286,170" />
            <path d="M104,72 C94,110 98,146 114,170" />
            <path d="M378,200 C360,220 322,222 300,208" />
            <path d="M22,200 C40,220 78,222 100,208" />
            <path d="M104,348 C160,362 240,362 296,348" />
          </g>

          {/* ── Shoulder ombre panels with the three stripes ──
                 Drawn into each piece of the shirt separately. Neither a
                 clipPath holding several sibling paths nor a <use> of a shared
                 <defs> group clipped reliably here — both let the panels bleed
                 past the sleeve edges — so each stamp is a plain subtree under
                 its own single-path clip. */}
          <g clipPath="url(#c-body)">
            <ShoulderArt />
          </g>
          <g clipPath="url(#c-sl)">
            <ShoulderArt />
          </g>
          <g clipPath="url(#c-sr)">
            <ShoulderArt />
          </g>

          {/* ── Shading: armhole occlusion, fold under the shoulder blades,
                 gather at the hem. ── */}
          <g clipPath="url(#c-body)">
            <g fill="#001a52" opacity="0.30" filter="url(#soft)">
              <path d="M114,162 C106,184 106,206 110,226 L94,226 C90,198 94,174 102,156 Z" />
              <path d="M286,162 C294,184 294,206 290,226 L306,226 C310,198 306,174 298,156 Z" />
            </g>
            <g fill="#001a52" opacity="0.22" filter="url(#softer)">
              <path d="M150,236 C180,252 220,252 250,236 L252,272 C216,288 184,288 148,272 Z" />
              <path d="M118,330 C180,350 220,350 282,330 L284,368 L116,368 Z" />
            </g>
            {/* Highlight along the spine. */}
            <path
              d="M186,110 C182,180 182,260 188,344 L212,344 C206,260 206,180 210,110 Z"
              fill="#ffffff"
              opacity="0.09"
              filter="url(#soft)"
            />
          </g>

          {/* ── Polo collar ── */}
          <g>
            {/* Shadow the collar casts onto the yoke. */}
            <path
              d="M144,64 C168,82 232,82 256,64 L258,82 C232,100 168,100 142,82 Z"
              fill="#001a52"
              opacity="0.38"
              filter="url(#soft)"
            />
            <path
              d="M144,48 C152,30 248,30 256,48 L258,72 C232,56 168,56 142,72 Z"
              fill="url(#g-collar)"
              stroke="#01277a"
              strokeWidth="1.4"
            />
            {/* Fold line where the collar turns over. */}
            <path
              d="M150,48 C164,38 236,38 250,48"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.22"
              strokeWidth="2"
            />
            {/* Inner neck tape. */}
            <path
              d="M162,50 C180,78 220,78 238,50"
              fill="none"
              stroke="#01236e"
              strokeWidth="2"
              strokeOpacity="0.35"
            />
          </g>

          {/* ── Name ── */}
          <text
            x="202"
            y="150"
            textAnchor="middle"
            fill={KIT.white}
            className="font-display text-[23px] font-bold"
            style={{ letterSpacing: "0.15em" }}
          >
            MAHESHWARI
          </text>

          {/* ── Number ── */}
          <g
            onClick={celebrateEighteen}
            aria-hidden="true"
            className="cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
            style={{ transformOrigin: "center", transformBox: "fill-box" }}
          >
            <text
              x="205"
              y="292"
              textAnchor="middle"
              fill={KIT.red}
              stroke={KIT.white}
              strokeWidth="9"
              className="font-display text-[132px] font-bold"
              style={{ letterSpacing: "0.08em", paintOrder: "stroke fill" }}
            >
              18
            </text>
          </g>
        </g>
      </motion.svg>
    </div>
  );
}
