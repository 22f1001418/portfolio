import Image from "next/image";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import type { LabEntry } from "@/types/content";

/** A Lab project, shown like a case-study tile: the real screenshot mounted in a soft rounded frame, then… */
export function ExperimentCard({ entry }: { entry: LabEntry }) {
  const body = (
    <>
      <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(160deg,var(--color-sky),var(--color-mist)_70%)] px-6 pt-8 sm:px-10 sm:pt-10">
        {entry.preview ? (
          <div className="overflow-hidden rounded-t-xl shadow-[0_24px_50px_-24px_rgba(13,23,48,0.45)] ring-1 ring-ink/10">
            <Image
              src={entry.preview.src}
              alt={`Screenshot of ${entry.title}`}
              width={entry.preview.width}
              height={entry.preview.height}
              sizes="(min-width: 768px) 520px, 100vw"
              className="block h-auto w-full"
            />
          </div>
        ) : (
          <div className="aspect-[16/10] rounded-t-xl bg-paper/60" />
        )}
      </div>

      <div className="mt-5 px-1">
        <h3 className="font-display text-xl font-bold text-ink">{entry.title}</h3>
        <p className="mt-1.5 line-clamp-2 font-body text-sm leading-relaxed text-ink-muted">
          {entry.note}
        </p>
        {entry.href ? (
          <IconHoverGroup
            as="a"
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded font-body text-sm font-semibold text-data underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-data"
          >
            Source code
            <AnimatedIcon icon="external-link" size={14} playOnView={false} />
          </IconHoverGroup>
        ) : null}
      </div>
    </>
  );

  return <article>{body}</article>;
}
