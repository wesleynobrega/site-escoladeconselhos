import { useEffect } from "react";
import { EventsSection } from "../components/EventsSection";
import { HeroSection } from "../components/HeroSection";
import { LibrarySection } from "../components/LibrarySection";
import { MissionSection } from "../components/MissionSection";
import { NewsSection } from "../components/NewsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { TeamSection } from "../components/TeamSection";

export const HomePage = () => {
  useEffect(() => {
    document.title = "Escola de Conselhos do Piauí — Formação para a garantia de direitos";
  }, []);

  return (
    <>
      <HeroSection />
      <MissionSection />
      <ProjectsSection />
      <NewsSection />
      <EventsSection />
      <TeamSection />
      <LibrarySection />
    </>
  );
};
