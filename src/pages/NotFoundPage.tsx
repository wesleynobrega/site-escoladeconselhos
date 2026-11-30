import { useEffect } from "react";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";

export const NotFoundPage = () => {
  useEffect(() => {
    document.title = "Página não encontrada | Escola de Conselhos do Piauí";
  }, []);

  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">
        <span className="tabular-nums text-brand">404</span> — Página não encontrada
      </p>
      <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(2.75rem,7vw,6rem)] font-normal leading-[1] tracking-[-0.035em]">
        Este endereço não leva a lugar nenhum.
      </h1>
      <p className="mt-6 max-w-[48ch] text-lg text-ink-soft">
        A página pode ter sido movida ou o link está incorreto.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Voltar ao início</Button>
        <Button href="/noticias" variant="secondary">
          Ver notícias
        </Button>
      </div>
    </Container>
  );
};
