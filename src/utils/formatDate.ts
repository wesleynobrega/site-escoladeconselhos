// src/utils/formatDate.ts

/**
 * Formata uma data ISO do Strapi para o formato brasileiro.
 * Ex: "2026-03-23T00:00:00.000Z" → "23 de março de 2026"
 */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
