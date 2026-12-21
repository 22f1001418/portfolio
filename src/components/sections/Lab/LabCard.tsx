import Image from "next/image";
import type { LabEntry } from "@/types/content";

/** The lab's own page, or its name on a dark plate when it has none. Fills its frame. */
export function LabScreen({ entry, sizes, eager = false }: { entry: LabEntry; sizes: string; eager?: boolean }) {
  return entry.preview ? (
    <Image src={entry.preview.src} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover object-top" />
  ) : (
    <div aria-hidden="true" className="flex h-full items-end bg-ink p-f21">
      <p className="max-w-[9ch] font-pixel text-[1.75rem] leading-[1.05] text-paper">{entry.plate}</p>
    </div>
  );
}

/** A lab: its page in a soft blue frame, a line about it and one button. The card holds still; the button opens the drawer. */
export function LabCard({ entry, onOpen }: { entry: LabEntry; onOpen: (opener: HTMLElement) => void }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-golden shrink-0 overflow-hidden rounded-3xl bg-[linear-gradient(160deg,var(--color-sky),#cfdef8)] px-4 pt-4">
        <div className="relative h-full overflow-hidden rounded-t-xl bg-mist shadow-[0_6px_16px_-8px_rgba(13,23,48,0.3)] ring-1 ring-ink/10">
          <LabScreen entry={entry} sizes="(min-width: 1024px) 350px, (min-width: 640px) 45vw, 90vw" />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3 className="font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-ink">{entry.title}</h3>
        <p className="mt-1 font-body text-[15px] leading-normal text-ink-muted">{entry.note}</p>
        <div className="mt-auto pt-f13">
          {/* The button's hit area is the whole card. */}
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`View lab: ${entry.title}`}
            onClick={(e) => onOpen(e.currentTarget)}
            className="inline-flex h-9 items-center rounded-full px-4 font-body text-sm font-semibold text-ink ring-1 ring-ink/20 transition-[background-color,color,box-shadow] duration-300 group-hover:bg-ink group-hover:text-paper group-hover:ring-ink after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
          >
            View lab
          </button>
        </div>
      </div>
    </article>
  );
}
