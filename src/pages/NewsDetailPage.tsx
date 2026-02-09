// src/pages/NewsDetailPage.tsx
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeftIcon } from "../components/Icons";
import { NEWS_DATA } from "../constants/index";

export const NewsDetailPage = () => {
  const { slug } = useParams();
  const article = NEWS_DATA.find((a) => a.slug === slug);

  // Já tens um useEffect para o scroll, podes adicionar a linha do título nele ou criar outro:
  useEffect(() => {
    window.scrollTo(0, 0);
    if (article) {
      document.title = `${article.title} | Notícias`;
    }
  }, [slug, article]);

  if (!article) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Notícia não encontrada!
        </h1>
        <Link
          to="/noticias"
          className="text-primary hover:underline mt-4 inline-block">
          Voltar para todas as notícias
        </Link>
      </div>
    );
  }

  return (
    <main className="py-12 md:py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <nav className="mb-8">
          <Link
            to="/noticias"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors font-semibold group">
            <ChevronLeftIcon className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            Voltar para Notícias
          </Link>
        </nav>

        <article>
          <header className="mb-8">
            <h1 className="text-3xl md:text-5xl font-extrabold text-text-primary leading-tight">
              {article.title}
            </h1>
            <p className="text-gray-500 mt-4 flex items-center gap-2">
              <span className="inline-block w-8 h-px bg-gray-300"></span>
              {article.date}
            </p>
          </header>

          <div className="aspect-video mb-10 overflow-hidden rounded-xl shadow-lg">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none text-text-secondary whitespace-pre-line leading-relaxed">
            {article.content}
          </div>
        </article>
      </div>
    </main>
  );
};
