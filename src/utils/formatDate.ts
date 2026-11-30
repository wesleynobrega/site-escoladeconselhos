/**
 * Converte uma data vinda do Strapi em Date.
 * Campos do tipo "date" chegam como "YYYY-MM-DD"; o construtor nativo
 * os interpreta como meia-noite UTC, o que no fuso do Piauí (UTC-3)
 * exibe o dia anterior. Por isso datas puras são criadas no horário local.
 */
export function parseDate(value: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (match) {
    const [, y, m, d] = match;
    return new Date(Number(y), Number(m) - 1, Number(d));
  }
  return new Date(value);
}

export function formatDate(
  isoDate: string | null | undefined,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  },
): string {
  if (!isoDate) return "";
  const date = parseDate(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("pt-BR", options);
}

export function getBestDate(
  date: string | null | undefined,
  createdAt: string | undefined,
): string {
  if (date) return formatDate(date);
  if (createdAt) return formatDate(createdAt);
  return "";
}
