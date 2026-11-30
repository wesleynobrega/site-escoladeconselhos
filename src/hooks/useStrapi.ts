// src/hooks/useStrapi.ts
import { useEffect, useState } from "react";
import { fetchAPI, StrapiPagination } from "../services/api";

interface UseStrapiState<T> {
  data: T | null;
  pagination: StrapiPagination | null;
  loading: boolean;
  error: string | null;
}

export function useStrapi<T>(
  endpoint: string,
  params?: Record<string, string>,
): UseStrapiState<T> {
  const [data, setData] = useState<T | null>(null);
  const [pagination, setPagination] = useState<StrapiPagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Serializa os parâmetros para que mudanças (ex.: slug, página) refaçam a busca
  const paramsKey = JSON.stringify(params ?? {});

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    fetchAPI<T>(endpoint, JSON.parse(paramsKey))
      .then((result) => {
        if (cancelled) return;
        setData(result.data);
        setPagination(result.meta?.pagination ?? null);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // Evita atualizar estado em componente desmontado ou com busca obsoleta
    return () => {
      cancelled = true;
    };
  }, [endpoint, paramsKey]);

  return { data, pagination, loading, error };
}
