// src/pages/NewsDetailPage.tsx
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeftIcon } from "../components/Icons";
import { useNewsBySlug } from "../hooks/useNews";
import { STRAPI_URL } from "../services/api";
import { formatDate } from "../utils/formatDate";

export const NewsDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: articles, loading, error } = useNewsBySlug(slug ?? "");

  const article = articles?.[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (article) {
      document.title = `${article.title} | Notícias`;
    }
  }, [slug, article]);

  const imageUrl = article?.image?.url
    ? `${STRAPI_URL}${article.image.url}`
    : (article?.imageUrl ?? null);

  // ── Estado de carregamento ─────────────────────────────────────────────────
  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 py-16 px-4">
        <div className="max-w-3xl mx-auto animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4" />
          <div className="h-10 bg-gray-200 rounded w-3/4" />
          <div className="h-64 bg-gray-200 rounded" />
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
          </div>
        </div>
      </main>
    );
  }

  // ── Erro ou não encontrado ─────────────────────────────────────────────────
  if (error || !article) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500 text-lg">Notícia não encontrada.</p>
        <Link
          to="/noticias"
          className="inline-flex items-center gap-1 text-blue-600 hover:underline">
          <ChevronLeftIcon className="w-4 h-4" />
          Voltar para Notícias
        </Link>
      </main>
    );
  }

  // ── Conteúdo principal ─────────────────────────────────────────────────────
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Botão voltar */}
        <Link
          to="/noticias"
          className="inline-flex items-center gap-1 text-blue-600 hover:underline mb-6">
          <ChevronLeftIcon className="w-4 h-4" />
          Voltar para Notícias
        </Link>

        {/* Título */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {article.title}
        </h1>

        {/* Data — usa publishedAt se disponível, senão date manual */}
        <p className="text-sm text-gray-400 mb-6">
          {formatDate(article.publishedAt ?? article.date)}
        </p>

        {/* Imagem de capa */}
        {imageUrl && (
          <img
            src={imageUrl}
            alt={article.title}
            width={896}
            height={504}
            className="w-full rounded-xl mb-8 object-cover max-h-96"
            loading="lazy"
          />
        )}

        {/* Conteúdo — Strapi Blocks (array) ou HTML string (legado constants) */}
        <div className="prose prose-lg max-w-none text-gray-700">
          {Array.isArray(article.content) ? (
            <BlocksRenderer content={article.content as any} />
          ) : (
            <div
              dangerouslySetInnerHTML={{ __html: article.content as string }}
            />
          )}
        </div>
      </div>
    </main>
  );
};
