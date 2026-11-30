import { CSSProperties, useEffect } from "react";
import { COURSES_URL, FACTS, PARTNERS, SITE_IMAGES } from "../constants/index";
import { cn } from "../utils/cn";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";

// A entrada é um momento raro: toca só na primeira montagem da visita.
// Ao voltar para a home pelo menu, o conteúdo já aparece pronto.
let hasPlayedEntrance = false;

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export const HeroSection = () => {
  const animate = !hasPlayedEntrance;

  useEffect(() => {
    hasPlayedEntrance = true;
  }, []);

  const enter = animate ? "enter" : undefined;

  return (
    <section aria-labelledby="hero-titulo" className="pb-20 pt-10 md:pb-28 md:pt-16">
      <Container>
        {/* Timeline: rótulo 0 · título 60 · texto 160 · CTAs 220 · foto 120 (clip) */}
        <p className={cn("eyebrow flex items-center gap-3", enter)} style={delay(0)}>
          <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
          ECEPI · Universidade Federal do Piauí
        </p>

        <h1
          id="hero-titulo"
          className={cn(
            "mt-7 max-w-[17ch] font-display text-[clamp(2.6rem,6.4vw,6rem)] font-normal leading-[1.0] tracking-[-0.035em]",
            enter,
          )}
          style={delay(60)}>
          Formação para a proteção e garantia de direitos da{" "}
          <em className="text-brand">criança e do adolescente</em>.
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 lg:col-span-6">
            <p
              className={cn("max-w-[54ch] text-lg leading-relaxed text-ink-soft md:text-xl/relaxed", enter)}
              style={delay(160)}>
              A Escola de Conselhos do Piauí promove formação permanente, com
              qualidade técnica e ética profissional, para Conselheiros
              Tutelares, Conselheiros de Direitos e profissionais do Sistema de
              Garantia de Direitos da Criança e do Adolescente.
            </p>
            <div className={cn("mt-9 flex flex-wrap gap-3", enter)} style={delay(220)}>
              <Button href={COURSES_URL}>Acessar cursos</Button>
              <Button href="/noticias" variant="secondary">
                Últimas notícias
              </Button>
            </div>
          </div>

          {/* Parceiros: decoração institucional — só fade, sem deslocamento */}
          <dl
            className={cn(
              "grid content-end gap-4 text-sm md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9",
              animate && "enter-fade",
            )}
            style={delay(260)}>
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex items-baseline justify-between gap-6 border-t border-ink/15 pt-3">
                <dt className="text-ink-soft">{partner.role}</dt>
                <dd className="text-right font-medium">{partner.name}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mt-14 md:mt-20">
          <div
            className={cn(
              "overflow-hidden rounded-[6px] bg-paper-deep",
              animate && "enter-clip",
            )}
            style={delay(120)}>
            <img
              src={SITE_IMAGES.hero}
              alt="Plateia e mesa de autoridades no Auditório Afonso Sena durante a Aula Magna de inauguração da Escola"
              width={1600}
              height={1200}
              {...{ fetchpriority: "high" }}
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
            />
          </div>
          <figcaption className="mt-3 flex justify-between gap-4 text-sm text-ink-soft">
            <span>Aula Magna de inauguração · Auditório Afonso Sena, CCN/UFPI</span>
            <span className="hidden tabular-nums sm:inline">11.12.2025</span>
          </figcaption>
        </figure>

        <dl className="mt-16 grid gap-10 sm:grid-cols-3 md:mt-24 md:gap-8">
          {FACTS.map((fact) => (
            <div key={fact.label} className="border-t border-ink/15 pt-5">
              <dt className="sr-only">{fact.label}</dt>
              <dd>
                <span className="block font-display text-[clamp(3rem,5.5vw,4.75rem)] font-light leading-none tracking-[-0.04em] text-brand tabular-nums">
                  {fact.value}
                </span>
                <span className="mt-3 block max-w-[24ch] text-ink-soft" aria-hidden="true">
                  {fact.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
};
