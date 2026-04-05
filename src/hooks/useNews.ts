// src/hooks/useNews.ts
import { NewsArticle } from "../types";
import { useStrapi } from "./useStrapi";

export function useNewsList() {
  return useStrapi<NewsArticle[]>("/news-articles", {
    "sort[0]": "publishedAt:desc", // ← era date:desc
    populate: "image",
  });
}

export function useNewsBySlug(slug: string) {
  return useStrapi<NewsArticle[]>("/news-articles", {
    "filters[slug][$eq]": slug,
    populate: "image",
  });
}
