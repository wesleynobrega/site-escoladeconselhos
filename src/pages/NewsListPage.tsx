// src/pages/NewsListPage.tsx
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "../components/Icons";
import { NewsCard, NewsCardSkeleton } from "../components/NewsCard";
import { Container } from "../components/ui/Container";
import { PageHeader } from "../components/ui/PageHeader";
import { useNewsList } from "../hooks/useNews";

const PAGE_SIZE = 9;

export const NewsListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("pagina")) || 1);

  const { data: articles, pagination, loading, error } = useNewsList(page, PAGE_SIZE);
  const pageCount = pagination?.pageCount ?? 1;

  useEffect(() => {
    document.title = "Notícias | Escola de Conselhos do Piauí";
  }, []);

  const goToPage = (target: number) => {
    setSearchParams(target === 1 ? {} : { pagina: String(target) });
    window.scrollTo(0, 0);
  };

  return (
    <>
      <PageHeader
        label="Notícias"
        title="O que acontece na Escola."
        intro="Editais, resultados, turmas e eventos da Escola de Conselhos do Piauí."
      />

      <Container className="pb-24 md:pb-32">
        {loading && (
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <NewsCardSkeleton key={n} />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="text-lg text-ink-soft">
            Não foi possível carregar as notícias agora. Tente novamente em
            alguns instantes.
          </p>
        )}

        {!loading && !error && articles?.length === 0 && (
          <p className="text-lg text-ink-soft">
            {page > 1 ? "Não há notícias nesta página." : "Nenhuma notícia publicada ainda."}
          </p>
        )}

        {!loading && !error && articles && articles.length > 0 && (
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}

        {!error && pageCount > 1 && (
          <nav
            aria-label="Paginação de notícias"
            className="mt-20 flex items-center justify-between border-t border-ink/15 pt-6">
            <button
              type="button"
              onClick={() => goToPage(page - 1)}
              disabled={page <= 1 || loading}
              className="btn btn-secondary disabled:pointer-events-none disabled:opacity-35">
              <ChevronLeftIcon className="h-4 w-4" />
              Anteriores
            </button>
            <span className="text-sm tabular-nums text-ink-soft">
              Página {page} de {pageCount}
            </span>
            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page >= pageCount || loading}
              className="btn btn-secondary disabled:pointer-events-none disabled:opacity-35">
              Próximas
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </nav>
        )}
      </Container>
    </>
  );
};
