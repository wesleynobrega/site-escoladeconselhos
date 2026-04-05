// src/services/api.ts

export const STRAPI_URL =
  import.meta.env.VITE_STRAPI_URL ?? "http://localhost:1337";

/**
 * Função genérica para buscar dados da API do Strapi v5.
 * Strapi v5 retorna { data: [...], meta: {...} }
 */
export async function fetchAPI<T>(
  endpoint: string,
  params?: Record<string, string>,
): Promise<T> {
  const query = params ? "?" + new URLSearchParams(params).toString() : "";

  const res = await fetch(`${STRAPI_URL}/api${endpoint}${query}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Erro na API do Strapi: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  return json.data as T;
}
