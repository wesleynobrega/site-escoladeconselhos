// src/components/NewsSection.tsx
import { Link } from "react-router-dom";
import { useNewsList } from "../hooks/useNews";
import { STRAPI_URL } from "../services/api";
import { NewsArticle } from "../types";
import { Card } from "./Card";
import { formatDate } from "../utils/formatDate";

export const NewsSection = () => {
  const { data: articles, loading, error } = useNewsList();

  const getImageUrl = (article: NewsArticle): string => {
    if (article.image?.url) return `${STRAPI_URL}${article.image.url}`;
    if (article.imageUrl) return article.imageUrl;
    return "/assets/images/banners/Banner_Geral.png";
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Confira nossas últimas notícias
        </h2>

        {/* Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="animate-pulse bg-gray-100 rounded-xl h-64"
              />
            ))}
          </div>
        )}

        {/* Erro */}
        {!loading && error && (
          <p className="text-center text-red-400 text-sm">{error}</p>
        )}

        {/* Cards */}
        {!loading && !error && articles && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.slice(0, 3).map((article) => (
              <Link
                key={article.id}
                to={`/noticias/${article.slug}`}
                className="block hover:opacity-90 transition-opacity">
                <Card imageUrl={getImageUrl(article)} title={article.title}>
                  <p className="text-sm text-gray-400 mb-1">
                    {formatDate(article.publishedAt ?? article.date)}
                  </p>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {article.excerpt}
                  </p>
                  <span className="text-blue-600 text-sm font-medium mt-2 inline-block">
                    Leia mais →
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {/* Botão ver todas */}
        <div className="text-center mt-10">
          <Link
            to="/noticias"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Ver todas as notícias
          </Link>
        </div>
      </div>
    </section>
  );
};
