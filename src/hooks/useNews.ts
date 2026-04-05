// src/hooks/useNews.ts
import { useStrapi } from "./useStrapi";
import { NewsArticle } from "../types";

export function useNewsList() {
  return useStrapi<NewsArticle[]>("/news-articles", {
    "sort[0]": "date:desc", // ← ordena por date primeiro
    "sort[1]": "createdAt:desc", // ← fallback quando date é null
    populate: "image",
  });
}

export function useNewsBySlug(slug: string) {
  return useStrapi<NewsArticle[]>("/news-articles", {
    "filters[slug][$eq]": slug,
    populate: "image",
  });
}
