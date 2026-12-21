"use client";

import { LabCard } from "@/components/sections/Lab/LabCard";
import { useLabDrawer } from "@/components/sections/Lab/useLabDrawer";
import type { LabEntry } from "@/types/content";

/** Labs side by side, each opening in the drawer. */
export function LabGrid({ entries }: { entries: LabEntry[] }) {
  const { openLab, drawer } = useLabDrawer(entries);
  return (
    <>
      <ul className="grid grid-cols-1 gap-x-f21 gap-y-f34 sm:grid-cols-2">
        {entries.map((e) => (
          <li key={e.title}>
            <LabCard entry={e} onOpen={(opener) => openLab(e, opener)} />
          </li>
        ))}
      </ul>
      {drawer}
    </>
  );
}
