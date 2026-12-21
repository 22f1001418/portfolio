"use client";

import { motion } from "framer-motion";
import { ConceptIcon, type ConceptIconName } from "@/components/icons/ConceptIcon";

const STAGES: { label: string; icon: ConceptIconName }[] = [
  { label: "Student", icon: "user" },
  { label: "Learner", icon: "book-open" },
  { label: "Teaching Assistant", icon: "graduation-cap" },
  { label: "Mentor", icon: "presentation-board" },
];

/** The journey as one continuous track: a line runs through every stage (including Teaching Assistant →… */
export function LearningArc() {
  return (
    <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-4 sm:gap-0">
      {/* Track: through the centres of the first and last stage. */}
      <span
        aria-hidden="true"
        className="absolute top-5 bottom-5 left-5 w-[2px] -translate-x-1/2 bg-ink/10 sm:top-5 sm:right-[calc(25%-20px)] sm:bottom-auto sm:left-5 sm:h-[2px] sm:w-auto sm:translate-x-0 sm:-translate-y-1/2"
      >
        <motion.span
          initial={{ transform: "scale(0)" }}
          whileInView={{ transform: "scale(1)" }}
          viewport={{ once: true, margin: "-80px 0px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 origin-top bg-pitch sm:origin-left"
        />
      </span>

      {STAGES.map((stage, i) => (
        <li
          key={stage.label}
          className="relative flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3"
        >
          <motion.span
            initial={{ transform: "scale(0.6)", opacity: 0 }}
            whileInView={{ transform: "scale(1)", opacity: 1 }}
            viewport={{ once: true, margin: "-80px 0px" }}
            transition={{ delay: 0.15 + i * 0.25, type: "spring", stiffness: 300, damping: 20 }}
            className={
              i === STAGES.length - 1
                ? "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-energy text-ink ring-4 ring-cream"
                : "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pitch text-paper ring-4 ring-cream"
            }
          >
            <ConceptIcon name={stage.icon} size={20} />
          </motion.span>
          <span className="font-body text-base font-semibold text-ink">
            {stage.label}
          </span>
        </li>
      ))}
    </ol>
  );
}
