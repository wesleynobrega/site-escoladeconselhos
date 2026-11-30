// src/services/api.ts

export const STRAPI_URL =
  import.meta.env.VITE_STRAPI_URL ?? "http://localhost:1337";

export interface StrapiPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiResponse<T> {
  data: T;
  meta?: { pagination?: StrapiPagination };
}

/**
 * Busca dados da API do Strapi v5.
 * Strapi v5 retorna { data: [...], meta: {...} }
 */
export async function fetchAPI<T>(
  endpoint: string,
  params?: Record<string, string>,
): Promise<StrapiResponse<T>> {
  const query = params ? "?" + new URLSearchParams(params).toString() : "";

  const res = await fetch(`${STRAPI_URL}/api${endpoint}${query}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Erro na API do Strapi: ${res.status} ${res.statusText}`);
  }

  return (await res.json()) as StrapiResponse<T>;
}

/** Monta a URL completa de um arquivo do Strapi (relativo ou absoluto). */
export function getStrapiMediaUrl(url: string): string {
  return /^https?:\/\//.test(url) ? url : `${STRAPI_URL}${url}`;
}
