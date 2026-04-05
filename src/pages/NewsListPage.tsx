// src/pages/NewsListPage.tsx
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Card } from "../components/Card";
import { useNewsList } from "../hooks/useNews";
import { STRAPI_URL } from "../services/api";
import { NewsArticle } from "../types";
import { formatDate } from "../utils/formatDate";

export const NewsListPage = () => {
  const { data: articles, loading, error } = useNewsList();

  useEffect(() => {
    document.title = "Notícias | Escola de Conselhos do Piauí";
  }, []);

  // Resolve URL da imagem: Strapi retorna caminho relativo (/uploads/...)
  const getImageUrl = (article: NewsArticle): string => {
    if (article.image?.url) return `${STRAPI_URL}${article.image.url}`;
    if (article.imageUrl) return article.imageUrl;
    return "/assets/images/banners/Banner_Geral.png";
  };

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Notícias</h1>
        <p className="text-gray-500 mb-10">
          Mantenha-se informado com nossas últimas publicações.
        </p>

        {/* Estado de carregamento — skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="animate-pulse bg-white rounded-xl h-64" />
            ))}
          </div>
        )}

        {/* Estado de erro */}
        {!loading && error && (
          <div className="text-center py-16">
            <p className="text-red-500 text-lg font-medium">
              Erro ao carregar notícias.
            </p>
            <p className="text-red-400 text-sm mt-1">{error}</p>
          </div>
        )}

        {/* Estado vazio */}
        {!loading && !error && articles?.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">Nenhuma notícia publicada ainda.</p>
          </div>
        )}

        {/* Lista de notícias */}
        {!loading && !error && articles && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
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
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
