import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { ProjectStory } from "@/components/primitives/ProjectStory";
import { Reveal } from "@/components/primitives/Reveal";
import { experience } from "@/content/experience";
import { selectedWork } from "@/content/selectedWork";

export function SelectedWork() {
  // Flagship first, then the rest in their content order.
  const ordered = [
    ...selectedWork.filter((c) => c.size === "flagship"),
    ...selectedWork.filter((c) => c.size !== "flagship"),
  ];

  const roleFor = (roleId: string) => experience.find((r) => r.id === roleId)!;

  return (
    <section
      id="work"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 md:px-16 md:py-28"
    >
      <Reveal className="mb-12 max-w-2xl md:mb-14">
        <EditorialHeading>The question, the mess, and the approach.</EditorialHeading>
      </Reveal>

      {/* Two wide cards per row instead of three narrow ones. */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {ordered.map((caseStory, i) => (
          <Reveal key={caseStory.id} delay={(i % 2) * 0.08} className="h-full">
            <ProjectStory caseStory={caseStory} role={roleFor(caseStory.roleId)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
