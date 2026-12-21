"use client";

import { ArrowPillLink } from "@/components/primitives/ArrowPillLink";
import { Carousel } from "@/components/primitives/Carousel";
import { LabCard } from "@/components/sections/Lab/LabCard";
import { useLabDrawer } from "@/components/sections/Lab/useLabDrawer";
import type { LabEntry } from "@/types/content";

/** A few labs in the same kind of row as the projects; the button leads to all of them. */
export function LabCarousel({ entries, all }: { entries: LabEntry[]; all: LabEntry[] }) {
  const { openLab, drawer } = useLabDrawer(all);
  return (
    <>
      <Carousel
        label="labs"
        itemClassName="w-[78vw] max-w-[343px] sm:w-[343px]"
        items={entries.map((e) => ({
          key: e.title,
          node: <LabCard entry={e} onOpen={(opener) => openLab(e, opener)} />,
        }))}
        action={<ArrowPillLink href="/works#labs" label="All labs" count={all.length} />}
      />
      {drawer}
    </>
  );
}
