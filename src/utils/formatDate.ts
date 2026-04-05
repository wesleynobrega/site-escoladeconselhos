export function formatDate(isoDate: string | null | undefined): string {
  if (!isoDate) return "";
  return new Date(isoDate).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function getBestDate(
  date: string | null | undefined,
  createdAt: string | undefined,
): string {
  if (date) return formatDate(date);
  if (createdAt) return formatDate(createdAt);
  return "";
}
