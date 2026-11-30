// src/hooks/useNews.ts
import { SyntheticEvent } from "react";
import { useStrapi } from "./useStrapi";
import { getStrapiMediaUrl } from "../services/api";
import { NewsArticle } from "../types";
import { SITE_IMAGES } from "../constants";

export function useNewsList(page = 1, pageSize = 9) {
  return useStrapi<NewsArticle[]>("/news-articles", {
    "sort[0]": "date:desc", // ← ordena por date primeiro
    "sort[1]": "createdAt:desc", // ← fallback quando date é null
    populate: "image",
    "pagination[page]": String(page),
    "pagination[pageSize]": String(pageSize),
  });
}

export function useNewsBySlug(slug: string) {
  return useStrapi<NewsArticle[]>("/news-articles", {
    "filters[slug][$eq]": slug,
    populate: "image",
  });
}

export const NEWS_FALLBACK_IMAGE = SITE_IMAGES.newsFallback;

/** Resolve a imagem da notícia: Strapi (relativa/absoluta) ou caminho local. */
export function getNewsImageUrl(article: NewsArticle): string {
  if (article.image?.url) return getStrapiMediaUrl(article.image.url);
  if (article.imageUrl) return article.imageUrl;
  return NEWS_FALLBACK_IMAGE;
}

/** Se a imagem do Strapi falhar (ex.: 404), troca uma única vez pela foto padrão. */
export function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
  const img = event.currentTarget;
  if (img.dataset.fallback) return;
  img.dataset.fallback = "true";
  img.src = NEWS_FALLBACK_IMAGE;
}
