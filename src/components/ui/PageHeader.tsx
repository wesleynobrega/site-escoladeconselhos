import { ReactNode } from "react";
import { Container } from "./Container";

interface PageHeaderProps {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}

/** Cabeçalho das páginas internas. Sem animação: troca de rota é frequente. */
export const PageHeader = ({ label, title, intro, children }: PageHeaderProps) => (
  <Container className="pb-12 pt-14 md:pb-16 md:pt-20">
    {children}
    <p className="eyebrow">{label}</p>
    <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.02] tracking-[-0.03em]">
      {title}
    </h1>
    {intro && (
      <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink-soft">
        {intro}
      </p>
    )}
    <div className="mt-12 h-px bg-ink/15 md:mt-16" />
  </Container>
);
