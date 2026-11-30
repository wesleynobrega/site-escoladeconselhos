import { AUDIENCES, SITE_IMAGES } from "../constants/index";
import { TextLink } from "./ui/Button";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export const MissionSection = () => (
  <section aria-labelledby="escola-titulo" className="py-20 md:py-28">
    <Container>
      <SectionHeader
        id="escola-titulo"
        index="01"
        label="A Escola"
        title="Fortalecer quem protege a infância no Piauí."
      />

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
        <figure className="md:col-span-5">
          <Reveal variant="clip" className="overflow-hidden rounded-[6px] bg-paper-deep">
            <img
              src={SITE_IMAGES.community}
              alt="Cursistas com camisetas laranjas da Escola de Conselhos na plateia da Aula Magna"
              width={860}
              height={645}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <figcaption className="mt-3 text-sm text-ink-soft">
            Cursistas na solenidade de inauguração, dezembro de 2025.
          </figcaption>
        </figure>

        <div className="flex flex-col justify-between gap-12 md:col-span-6 md:col-start-7">
          <blockquote className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-light leading-[1.2] tracking-[-0.02em]">
            Núcleo da Escola de Conselhos no Piauí para a formação continuada de
            conselheiros e profissionais que atuam no Sistema de Garantia de
            Direitos —{" "}
            <span className="text-brand">para o fortalecimento da rede.</span>
          </blockquote>

          <div>
            <p className="eyebrow">Para quem é</p>
            <ul className="mt-5">
              {AUDIENCES.map((audience, index) => (
                <li
                  key={audience}
                  className="flex gap-5 border-t border-ink/15 py-4 text-lg last:border-b">
                  <span className="pt-1 text-sm tabular-nums text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {audience}
                </li>
              ))}
            </ul>
            <TextLink href="/sobre-nos" className="mt-8">
              Conheça a equipe
            </TextLink>
          </div>
        </div>
      </div>
    </Container>
  </section>
);
