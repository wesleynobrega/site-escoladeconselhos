import { useEffect } from "react";
import { AboutUsSection } from "../components/AboutUsSection";
import { EventsSection } from "../components/EventsSection";
import { HeroSection } from "../components/HeroSection";
import { LibrarySection } from "../components/LibrarySection";
import { NewsSection } from "../components/NewsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { SocialsSection } from "../components/SocialsSection";

export const HomePage = () => {
  useEffect(() => {
    document.title = "Início | Escola de Conselhos do Piauí";
  }, []);

  return (
    <>
      <section className="w-full pt-3">
        <div className="mx-auto max-w-[98%] rounded-2xl overflow-hidden shadow-lg">
          <img
            src="/assets/images/banners/logobanner.png"
            alt="Banner principal da Escola de Conselhos do Piauí"
            className="w-full h-[320px] md:h-[460px] lg:h-[580px] object-cover object-center"
          />
        </div>
      </section>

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
