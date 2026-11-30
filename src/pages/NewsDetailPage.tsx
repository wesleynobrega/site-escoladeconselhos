// src/pages/NewsDetailPage.tsx
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon } from "../components/Icons";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { useNewsBySlug } from "../hooks/useNews";
import { getStrapiMediaUrl } from "../services/api";
import { getBestDate } from "../utils/formatDate";

const BackLink = () => (
  <Link
    to="/noticias"
    className="btn !p-0 text-[15px] font-medium text-ink-soft hover:text-ink">
    <ArrowRightIcon className="h-4 w-4 rotate-180" />
    <span className="link-line">Todas as notícias</span>
  </Link>
);

export const NewsDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: articles, loading, error } = useNewsBySlug(slug ?? "");

  const article = articles?.[0];

  useEffect(() => {
    if (article) {
      document.title = `${article.title} | Notícias`;
    }
  }, [article]);

  const imageUrl = article?.image?.url
    ? getStrapiMediaUrl(article.image.url)
    : (article?.imageUrl ?? null);

  // ── Carregamento ───────────────────────────────────────────────────────────
  if (loading) {
    return (
      <Container className="pb-24 pt-14 md:pt-20" >
        <div className="mx-auto max-w-[68ch] animate-pulse space-y-5" aria-hidden="true">
          <div className="h-4 w-32 rounded bg-ink/[0.06]" />
          <div className="h-12 w-full rounded bg-ink/[0.06]" />
          <div className="h-12 w-3/4 rounded bg-ink/[0.06]" />
        </div>
      </Container>
    );
  }

  // ── Erro ou não encontrada ─────────────────────────────────────────────────
  if (error || !article) {
    return (
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">Notícias</p>
        <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] font-normal leading-[1.05] tracking-[-0.03em]">
          Notícia não encontrada.
        </h1>
        <p className="mt-5 max-w-[48ch] text-lg text-ink-soft">
          {error
            ? "Não foi possível carregar a notícia agora. Tente novamente em alguns instantes."
            : "O endereço pode ter mudado ou a notícia foi removida."}
        </p>
        <Button href="/noticias" className="mt-10">
          Ver todas as notícias
        </Button>
      </Container>
    );
  }

  // ── Conteúdo ───────────────────────────────────────────────────────────────
  return (
    <article className="pb-24 md:pb-32">
      <Container className="pt-10 md:pt-14">
        <BackLink />

        <header className="mx-auto mt-12 max-w-[68ch] md:mt-16">
          <p className="eyebrow tabular-nums">
            Notícia · {getBestDate(article.date, article.createdAt)}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.03em]">
            {article.title}
          </h1>
        </header>

        {imageUrl && (
          <figure className="mx-auto mt-12 max-w-[1080px] md:mt-16">
            <img
              src={imageUrl}
              alt={article.image?.alternativeText || ""}
              width={article.image?.width ?? 1600}
              height={article.image?.height ?? 900}
              onError={(e) => {
                const figure = e.currentTarget.closest("figure");
                if (figure) figure.hidden = true;
              }}
              className="max-h-[640px] w-full rounded-[6px] bg-paper-deep object-cover"
            />
          </figure>
        )}

        {/* Strapi Blocks (array) ou HTML legado (string) */}
        <div className="prose prose-lg mx-auto mt-12 max-w-[68ch] md:mt-16">
          {Array.isArray(article.content) ? (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            <BlocksRenderer content={article.content as any} />
          ) : (
            <div dangerouslySetInnerHTML={{ __html: article.content as string }} />
          )}
        </div>

        <footer className="mx-auto mt-16 max-w-[68ch] border-t border-ink/15 pt-8">
          <BackLink />
        </footer>
      </Container>
    </article>
  );
};
