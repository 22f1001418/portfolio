import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { ProjectDialogProvider } from "@/components/projects/ProjectDialogProvider";
import { WorksGrid } from "@/components/projects/WorksGrid";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Works — ${site.name}`,
  description: `Every project by ${site.name}: machine learning, AI agents, teaching tools, products and analytics, plus labs and course notes.`,
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <ProjectDialogProvider>
      <main className="relative mx-auto max-w-[1200px] px-5 pt-28 pb-f89 sm:px-8 md:px-16 md:pt-32">
        {/* Where /works#labs lands: the top of the page. */}
        <span id="labs" aria-hidden="true" className="absolute top-0" />
        <Link
          href="/#work"
          className="group mb-f21 inline-flex items-center gap-2 rounded-full font-body text-sm font-semibold text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
        >
          <span className="rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5">
            <AnimatedIcon icon="arrow-right" size={15} playOnView={false} />
          </span>
          Back home
        </Link>
        <WorksGrid
          title={
            <EditorialHeading as="h1" className="max-w-3xl">
              All the work.
            </EditorialHeading>
          }
        />
      </main>
    </ProjectDialogProvider>
  );
}
