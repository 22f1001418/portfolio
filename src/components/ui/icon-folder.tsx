"use client";

import * as React from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/* ------------------------------------------------------------------ */
/*  Icon Folder — a glass folder with app icons fanned out of it.       */
/*  Pops in when it scrolls into view; hover / tap / Enter spreads the  */
/*  icons wider. The folder tab shape is drawn to the real card width.  */
/*                                                                      */
/*  From 21st.dev. Adapted for this site: a "paper" theme in the India  */
/*  palette, site fonts, a taller pocket for longer tag lists, and an   */
/*  optional cap on visible tags (the rest fold into "+N").             */
/* ------------------------------------------------------------------ */

export type FolderIcon = {
  /** Image URL of an app icon (square works best). */
  src?: string;
  /** Or any custom node (SVG, emoji, component). */
  node?: React.ReactNode;
  /** Tile background behind `node`. */
  background?: string;
  label?: string;
};

export type IconFolderProps = {
  title: string;
  /** One line under the title. */
  subtitle?: string;
  tags: string[];
  icons: FolderIcon[];
  theme?: "dark" | "light" | "paper";
  /** Start spread open (no hover needed). */
  defaultOpen?: boolean;
  /** Horizontal distance between fanned icons, px. */
  spread?: number;
  /** Small icon pill in the corner of the folder. */
  showPill?: boolean;
  /** Show at most this many tags; the rest collapse into "+N". */
  maxTags?: number;
  /** "sm": a compact folder — small tiles, title only (pass tags={[]}). */
  size?: "md" | "sm";
  /** Keep the icons tucked inside the folder until it is hovered/open. */
  tuck?: boolean;
  /** Hover state driven from outside (e.g. the whole row is hovered). */
  hovered?: boolean;
  className?: string;
};

const THEMES = {
  dark: {
    ink: "#ffffff",
    sub: "rgba(255,255,255,.6)",
    chipBg: "rgba(36,36,36,.7)",
    chipBorder: "#282828",
    chipInk: "#9f9f9f",
    back: "linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.008) 60%)",
    backEdge: "rgba(255,255,255,.07)",
    front:
      "linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.015) 55%),rgba(12,12,12,.95)",
    frontEdge: ["rgba(255,255,255,.38)", "rgba(255,255,255,.1)", "rgba(255,255,255,0)"],
    glow: "rgba(255,255,255,.10)",
    pillBg: "rgba(0,0,0,.55)",
    pillBorder: "rgba(255,255,255,.08)",
    tileRing: "rgba(255,255,255,.14)",
    tileShadow: "rgba(0,0,0,.55)",
    focus: "rgba(255,255,255,.4)",
  },
  light: {
    ink: "#111111",
    sub: "#6b6b6b",
    chipBg: "rgba(255,255,255,.7)",
    chipBorder: "#e2e2e2",
    chipInk: "#6b6b6b",
    back: "linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.015) 60%)",
    backEdge: "rgba(0,0,0,.08)",
    front:
      "linear-gradient(160deg,rgba(255,255,255,.95),rgba(255,255,255,.55) 55%),rgba(240,240,238,.95)",
    frontEdge: ["rgba(255,255,255,1)", "rgba(0,0,0,.06)", "rgba(0,0,0,.04)"],
    glow: "rgba(60,44,255,.10)",
    pillBg: "rgba(255,255,255,.8)",
    pillBorder: "rgba(0,0,0,.08)",
    tileRing: "rgba(0,0,0,.08)",
    tileShadow: "rgba(0,0,0,.18)",
    focus: "rgba(0,0,0,.35)",
  },
  /** Site palette: India-blue back plate, warm paper glass pocket. */
  paper: {
    ink: "#0d1730",
    sub: "#4e566a",
    chipBg: "rgba(255,255,255,.75)",
    chipBorder: "rgba(13,23,48,.12)",
    chipInk: "#4e566a",
    back: "linear-gradient(180deg,rgba(11,58,142,.16),rgba(11,58,142,.05) 70%)",
    backEdge: "rgba(11,58,142,.18)",
    front:
      "linear-gradient(160deg,rgba(255,255,255,.96),rgba(255,255,255,.6) 55%),rgba(244,238,226,.95)",
    frontEdge: ["rgba(255,255,255,1)", "rgba(13,23,48,.08)", "rgba(13,23,48,.05)"],
    glow: "rgba(255,143,31,.16)",
    pillBg: "rgba(255,255,255,.85)",
    pillBorder: "rgba(13,23,48,.08)",
    tileRing: "rgba(13,23,48,.08)",
    tileShadow: "rgba(13,23,48,.22)",
    focus: "rgba(11,58,142,.5)",
  },
} as const;

/* folder outlines: front pocket has its tab on the left, back plate on the right */
const pathL = (w: number, h: number, r: number, d: number, tw: number, s: number) =>
  `M0 ${r}A${r} ${r} 0 0 1 ${r} 0L${tw} 0C${tw + s * 0.55} 0 ${tw + s * 0.45} ${d} ${tw + s} ${d}L${w - r} ${d}A${r} ${r} 0 0 1 ${w} ${d + r}L${w} ${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}L${r} ${h}A${r} ${r} 0 0 1 0 ${h - r}Z`;
const pathR = (w: number, h: number, r: number, d: number, tw: number, s: number) => {
  const x = w - tw;
  return `M0 ${d + r}A${r} ${r} 0 0 1 ${r} ${d}L${x - s} ${d}C${x - s * 0.45} ${d} ${x - s * 0.55} 0 ${x} 0L${w - r} 0A${r} ${r} 0 0 1 ${w} ${r}L${w} ${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}L${r} ${h}A${r} ${r} 0 0 1 0 ${h - r}Z`;
};

function useShape(
  ref: React.RefObject<HTMLDivElement | null>,
  make: (w: number, h: number) => string,
) {
  const [d, setD] = React.useState("");
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setD(make(el.offsetWidth, el.offsetHeight)));
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return d;
}

function Tile({ icon, ring, shadow }: { icon: FolderIcon; ring: string; shadow: string }) {
  return (
    <div
      className="grid h-full w-full place-items-center overflow-hidden rounded-[inherit]"
      style={{
        background: icon.src ? undefined : (icon.background ?? "#ffffff"),
        boxShadow: `0 6px 14px ${shadow}, 0 0 0 1px ${ring}`,
      }}
    >
      {icon.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={icon.src} alt="" draggable={false} className="h-full w-full object-cover" />
      ) : (
        icon.node
      )}
    </div>
  );
}

export function IconFolder({
  title,
  subtitle,
  tags,
  icons,
  theme = "paper",
  defaultOpen = false,
  spread: spreadProp,
  showPill = true,
  maxTags,
  size = "md",
  tuck = false,
  hovered = false,
  className = "",
}: IconFolderProps) {
  const t = THEMES[theme];
  const sm = size === "sm";
  const spread = spreadProp ?? (sm ? 22 : 46);
  const tile = sm ? 32 : 54;
  const corner = sm ? 14 : 22;
  const gid = React.useId().replace(/:/g, "");

  const rootRef = React.useRef<HTMLDivElement>(null);
  const frontRef = React.useRef<HTMLDivElement>(null);
  const backRef = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(false);
  const [open, setOpen] = React.useState(defaultOpen);
  const [hover, setHover] = React.useState(false);
  const [hi, setHi] = React.useState<number | null>(null);
  const reduced = useReducedMotion();
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const frontD = useShape(frontRef, (w, h) =>
    pathL(w, h, corner, corner, Math.round(w * 0.42), sm ? 26 : 42),
  );
  const backD = useShape(backRef, (w, h) =>
    pathR(w, h, corner, corner, Math.round(w * 0.4), sm ? 26 : 42),
  );

  const visibleTags = maxTags && tags.length > maxTags ? tags.slice(0, maxTags) : tags;
  const hiddenCount = tags.length - visibleTags.length;

  const n = icons.length;
  const rs = n > 1 ? 25 / (n - 1) : 0; // degrees of tilt per step
  const wide = open || hover || hovered;
  const lift = wide;
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const toggle = () => setOpen((o) => !o);

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={`${title}: ${tags.join(", ")}`}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setHi(null);
      }}
      className={`relative isolate flex h-full w-full cursor-pointer flex-col select-none ${sm ? "pt-[44px]" : "pt-[78px]"} outline-none [-webkit-tap-highlight-color:transparent] focus-visible:rounded-3xl focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 ${className}`}
      style={{
        color: t.ink,
        outlineColor: t.focus,
        zIndex: lift ? 2 : undefined,
        opacity: shown || reduced ? 1 : 0,
        transform:
          shown || reduced
            ? lift
              ? "translateY(-4px)"
              : "none"
            : "translateY(34px) scale(.92)",
        transition: reduced ? "none" : `transform .9s ${ease}, opacity .6s ease`,
      }}
    >
      {/* soft glow behind the folder */}
      <div
        className="pointer-events-none absolute top-6 right-[14%] left-[14%] -z-10 h-[140px] rounded-full opacity-70"
        style={{ background: `radial-gradient(closest-side, ${t.glow}, transparent)` }}
      />

      {/* back plate */}
      <div
        ref={backRef}
        className="absolute inset-x-0 top-[14px] bottom-0"
        style={{ background: t.back, clipPath: backD ? `path('${backD}')` : undefined }}
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <path d={backD} fill="none" stroke={t.backEdge} strokeWidth="2" />
        </svg>
      </div>

      {/* fanned icons */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {icons.map((icon, i) => {
          const k = i - (n - 1) / 2;
          const gap = wide ? spread * 1.15 : spread;
          // Tucked: the icons sit low, behind the glass pocket, and only
          // rise out of the folder when it's hovered.
          const y = tuck && !wide ? tile * 0.95 : k * k * 6 - (wide ? 8 : 0);
          const rot = tuck && !wide ? k * rs * 0.4 : k * rs * (wide ? 1.2 : 1);
          return (
            <div
              key={i}
              className="absolute left-1/2 [backface-visibility:hidden]"
              style={{
                top: sm ? 14 : 30,
                width: tile,
                height: tile,
                marginLeft: -tile / 2,
                borderRadius: sm ? 9 : 15,
                zIndex: hi === i ? 5 : undefined,
                opacity: shown || reduced ? 1 : 0,
                transform:
                  shown || reduced
                    ? `translate3d(${k * gap}px, ${y}px, 0) rotate(${rot}deg)`
                    : `translate3d(${k * spread * 0.6}px, 80px, 0)`,
                transition: reduced ? "none" : `transform ${wide ? 0.6 : 0.9}s ${ease}, opacity .5s`,
                transitionDelay: reduced ? "0s" : wide ? `${i * 0.04}s` : `${0.35 + i * 0.08}s`,
              }}
            >
              <div
                className="pointer-events-auto relative h-full w-full rounded-[inherit]"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHi(i)}
                onPointerLeave={() => setHi((h) => (h === i ? null : h))}
                style={{
                  transform:
                    hi === i
                      ? `translateY(-12px) rotate(${-rot}deg) scale(1.08)`
                      : hi !== null
                        ? "scale(.96)"
                        : "none",
                  filter: hi !== null && hi !== i ? "saturate(.75) brightness(.92)" : "none",
                  transition: reduced ? "none" : `transform .45s ${ease}, filter .3s ease`,
                }}
              >
                <Tile icon={icon} ring={t.tileRing} shadow={t.tileShadow} />
                {icon.label && (
                  <span
                    className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 rounded-full border px-2.5 py-1 font-mono text-[10px] leading-4 font-bold tracking-wider whitespace-nowrap uppercase backdrop-blur-[8px]"
                    style={{
                      background: t.pillBg,
                      borderColor: t.pillBorder,
                      color: t.ink,
                      opacity: hi === i ? 1 : 0,
                      transform: `translateX(-50%) translateY(${hi === i ? 0 : 6}px)`,
                      transition: reduced ? "none" : `opacity .25s ease, transform .35s ${ease}`,
                    }}
                  >
                    {icon.label}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Front pocket. Nearly opaque instead of real frosted glass: blurring what is behind seven folders made the page stutter. */}
      <div
        ref={frontRef}
        className={`relative flex-1 overflow-hidden ${sm ? "pb-3" : "pb-5"}`}
        style={{
          background: t.front,
          clipPath: frontD ? `path('${frontD}')` : undefined,
          transform: lift ? "translateY(3px)" : "none",
          transition: reduced ? "none" : `transform .6s ${ease}`,
        }}
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`edge-${gid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={t.frontEdge[0]} />
              <stop offset=".35" stopColor={t.frontEdge[1]} />
              <stop offset="1" stopColor={t.frontEdge[2]} />
            </linearGradient>
          </defs>
          <path d={frontD} fill="none" stroke={`url(#edge-${gid})`} strokeWidth="2" />
        </svg>

        <h3
          className={`m-0 font-display font-bold tracking-tight ${sm ? "px-3 pt-[20px] text-[12px] leading-[15px]" : "px-5 pt-[34px] text-lg leading-6"}`}
        >
          {title}
        </h3>
        {subtitle && (
          <p className="mx-5 mt-1 font-body text-[13px] leading-snug" style={{ color: t.sub }}>
            {subtitle}
          </p>
        )}
        <div className={`mx-5 flex flex-wrap gap-1.5 ${visibleTags.length ? "mt-4" : "hidden"}`}>
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-2 py-0.5 font-mono text-[10px] leading-4 tracking-wide whitespace-nowrap uppercase"
              style={{
                background: t.chipBg,
                borderColor: hi !== null && icons[hi]?.label === tag ? t.focus : t.chipBorder,
                color: hi !== null && icons[hi]?.label === tag ? t.ink : t.chipInk,
                transition: "border-color .25s ease, color .25s ease",
              }}
            >
              {tag}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span
              className="h-6 rounded-full border px-2.5 py-0.5 font-mono text-[10px] leading-5 font-bold"
              style={{ background: t.chipBg, borderColor: t.chipBorder, color: t.ink }}
            >
              +{hiddenCount}
            </span>
          )}
        </div>

        {showPill && (
          <span
            className="absolute right-3.5 bottom-3.5 flex h-[34px] items-center gap-1.5 rounded-full border px-1.5"
            style={{ background: t.pillBg, borderColor: t.pillBorder }}
            aria-hidden="true"
          >
            {icons.map((icon, i) => (
              <span key={i} className="block h-[22px] w-[22px] overflow-hidden rounded-[7px]">
                <span
                  className="grid h-full w-full place-items-center [&_svg]:h-[60%] [&_svg]:w-[60%]"
                  style={{ background: icon.src ? undefined : (icon.background ?? "#ffffff") }}
                >
                  {icon.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={icon.src} alt="" className="h-full w-full object-cover" />
                  ) : (
                    icon.node
                  )}
                </span>
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

export default IconFolder;
