// src/components/NewsSection.tsx
import { useNewsList } from "../hooks/useNews";
import { NewsCard, NewsCardSkeleton } from "./NewsCard";
import { TextLink } from "./ui/Button";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export const NewsSection = () => {
  // Busca apenas as 3 notícias exibidas na página inicial
  const { data: articles, loading, error } = useNewsList(1, 3);
  const [featured, ...rest] = articles ?? [];

  return (
    <section aria-labelledby="noticias-titulo" className="py-20 md:py-28">
      <Container>
        <SectionHeader
          id="noticias-titulo"
          index="03"
          label="Notícias"
          title="Editais, turmas e o que acontece na Escola."
          action={<TextLink href="/noticias">Todas as notícias</TextLink>}
        />

        <div className="mt-14 md:mt-20">
          {loading && (
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <NewsCardSkeleton feature />
              </div>
              <div className="space-y-8 lg:col-span-5">
                <NewsCardSkeleton />
              </div>
            </div>
          )}

          {!loading && error && (
            <p className="border-t border-ink/15 pt-6 text-ink-soft">
              Não foi possível carregar as notícias agora. Tente novamente em
              alguns instantes.
            </p>
          )}

          {!loading && !error && !featured && (
            <p className="border-t border-ink/15 pt-6 text-ink-soft">
              Nenhuma notícia publicada ainda.
            </p>
          )}

          {!loading && !error && featured && (
            // Uma entrada para o bloco inteiro — sem cascata de cards
            <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
              <NewsCard article={featured} layout="feature" className="lg:col-span-7" />
              {rest.length > 0 && (
                <div className="lg:col-span-5 [&>*:last-child]:border-b">
                  {rest.map((article) => (
                    <NewsCard key={article.id} article={article} layout="compact" />
                  ))}
                </div>
              )}
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
};
