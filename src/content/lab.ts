import type { LabEntry } from "@/types/content";

export const labEntries: LabEntry[] = [
  {
    title: "QueryCanvas",
    status: "SHIPPED",
    note: "An interactive SQL visualizer — step through queries and watch rows highlight, filter, sort, group, and join in real time.",
    href: "https://github.com/22f1001418/QueryCanvas",
    slug: "querycanvas",
    // Captured from the repo's own production build (dist/), 1440×900.
    preview: { src: "/lab/querycanvas.png", width: 1440, height: 900 },
  },
  {
    title: "NumPy Visualizer",
    status: "SHIPPED",
    note: "A cinematic, animation-first tool for visualizing NumPy operations — built to make broadcasting and array mechanics click.",
    href: "https://github.com/22f1001418/Numpy-Visualizer",
    slug: "numpy-visualizer",
    preview: { src: "/lab/numpy-visualizer.png", width: 1440, height: 900 },
  },
];
