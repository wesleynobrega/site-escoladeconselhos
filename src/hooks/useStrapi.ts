// src/hooks/useStrapi.ts
import { useEffect, useState } from "react";
import { fetchAPI } from "../services/api";

interface UseStrapiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useStrapi<T>(
  endpoint: string,
  params?: Record<string, string>,
): UseStrapiState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    fetchAPI<T>(endpoint, params)
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // Evita atualizar estado em componente desmontado
    return () => {
      cancelled = true;
    };
  }, [endpoint]); // eslint-disable-line react-hooks/exhaustive-deps

  return { data, loading, error };
}
