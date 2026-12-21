"use client";

import Image from "next/image";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { useProjectDialog } from "@/components/projects/ProjectDialogProvider";
import type { LabEntry } from "@/types/content";

/** A Lab project, shown like a case-study tile: the real screenshot mounted in a soft rounded frame, then the title and a line. Opens the project's write-up when it has one. */
export function ExperimentCard({ entry }: { entry: LabEntry }) {
  const { open } = useProjectDialog();
  const slug = entry.slug;

  const frame = (
    <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(160deg,var(--color-sky),var(--color-mist)_70%)] px-6 pt-8 sm:px-10 sm:pt-10">
      {entry.preview ? (
        <div className="overflow-hidden rounded-t-xl shadow-[0_24px_50px_-24px_rgba(13,23,48,0.45)] ring-1 ring-ink/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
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
  );

  return (
    <article>
      {slug ? (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={(e) => open(slug, { opener: e.currentTarget })}
          className="group block w-full rounded-3xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
        >
          {frame}
          <h3 className="mt-5 px-1 font-display text-xl font-bold text-ink underline-offset-4 group-hover:underline">
            {entry.title}
          </h3>
        </button>
      ) : (
        <>
          {frame}
          <h3 className="mt-5 px-1 font-display text-xl font-bold text-ink">{entry.title}</h3>
        </>
      )}

      <div className="px-1">
        <p className="mt-1.5 line-clamp-2 font-body text-sm leading-relaxed text-ink-muted">{entry.note}</p>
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
    </article>
  );
}
