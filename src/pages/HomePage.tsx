import { useEffect } from "react"; // Importação necessária
import { AboutUsSection } from "../components/AboutUsSection";
import { EventsSection } from "../components/EventsSection";
import { HeroSection } from "../components/HeroSection";
import { LibrarySection } from "../components/LibrarySection";
import { NewsSection } from "../components/NewsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { SocialsSection } from "../components/SocialsSection";

export const HomePage = () => {
  // Atualiza o título da aba do navegador ao montar o componente
  useEffect(() => {
    document.title = "Início | Escola de Conselhos do Piauí";
  }, []);

  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <NewsSection />
      <AboutUsSection />
      <EventsSection />
      <LibrarySection />
      <SocialsSection />
    </>
  );
};
