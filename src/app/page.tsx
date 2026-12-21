import { CareerStory } from "@/components/sections/CareerStory/CareerStory";
import { CurrentWork } from "@/components/sections/CurrentWork/CurrentWork";
import { Hero } from "@/components/sections/Hero/Hero";
import { IITMadrasSection } from "@/components/sections/IITMadras/IITMadrasSection";
import { LabPlaceholder } from "@/components/sections/Lab/LabPlaceholder";
import { OffTheClockPlaceholder } from "@/components/sections/OffTheClock/OffTheClockPlaceholder";
import { ProjectDialogProvider } from "@/components/projects/ProjectDialogProvider";
import { PlayerProfile } from "@/components/sections/PlayerProfile/PlayerProfile";
import { SelectedWork } from "@/components/sections/SelectedWork/SelectedWork";
import { SportsAnalytics } from "@/components/sections/SportsAnalytics/SportsAnalytics";
import { ThingsIKnow } from "@/components/sections/ThingsIKnow/ThingsIKnow";

export default function Home() {
  return (
    <ProjectDialogProvider>
    <main>
      <Hero />
      <PlayerProfile />
      <CurrentWork />
      <IITMadrasSection />
      <SelectedWork />
      <SportsAnalytics />
      <ThingsIKnow />
      <CareerStory />
      <LabPlaceholder />
      <OffTheClockPlaceholder />
    </main>
    </ProjectDialogProvider>
  );
}
