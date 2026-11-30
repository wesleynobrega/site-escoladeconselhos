import { PROJECTS_DATA } from "../constants/index";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export const ProjectsSection = () => (
  <section aria-labelledby="cursos-titulo" className="bg-paper-deep py-20 md:py-28">
    <Container>
      <SectionHeader
        id="cursos-titulo"
        index="02"
        label="Cursos"
        title="Formação gratuita, a distância, para toda a rede."
      />

      <div className="mt-14 space-y-16 md:mt-20">
        {PROJECTS_DATA.map((project) => (
          <article
            key={project.title}
            className="group grid gap-10 md:grid-cols-12 md:items-center md:gap-8">
            <Reveal variant="clip" className="overflow-hidden rounded-[6px] md:col-span-6">
              <img
                src={project.imageUrl}
                alt="Palestrante durante a Aula Magna, diante do mural do auditório"
                width={1400}
                height={1050}
                loading="lazy"
                className="zoom-img aspect-[4/3] w-full object-cover"
              />
            </Reveal>

            <div className="md:col-span-5 md:col-start-8">
              <ul className="flex flex-wrap gap-2 text-[13px] font-medium">
                {["Gratuito", "A distância", "AVA da Escola"].map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-ink/20 px-3 py-1.5 text-ink-soft">
                    {tag}
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.02em]">
                {project.title}
              </h3>
              <p className="mt-5 max-w-[60ch] leading-relaxed text-ink-soft">
                {project.description}
              </p>
              <Button href={project.externalLink} className="mt-8">
                Acessar no AVA
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
