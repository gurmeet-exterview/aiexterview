"use client";

import { useState, useCallback } from "react";

interface CachedData<T> {
  data: T[];
  totalPages: number;
  totalItems: number;
}

interface UsePageCacheOptions<T, P> {
  fetchData: (params: P) => Promise<CachedData<T>>;
  pageSize: number;
  cacheSize?: number;
}

export function usePageCache<T, P extends { page: number }>({
  fetchData,
  pageSize,
  cacheSize = 5,
}: UsePageCacheOptions<T, P>) {
  const [cache, setCache] = useState<Record<number, CachedData<T>>>({});
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const loadPage = useCallback(
    async (
      page: number,
      additionalParams: Omit<P, "page" | "start" | "end" | "size">
    ) => {
      if (cache[page]) {
        return cache[page];
      }

      const start = (page - 1) * pageSize + 1;
      const end = start + pageSize - 1;

      const result = await fetchData({
        ...additionalParams,
        start,
        end,
        size: pageSize,
        page,
      } as unknown as P);

      setCache((prevCache) => {
        const newCache = { ...prevCache, [page]: result };
        const cacheKeys = Object.keys(newCache).map(Number);
        if (cacheKeys.length > cacheSize) {
          const oldestPage = Math.min(...cacheKeys);
          const newCache = { ...prevCache };
          delete newCache[oldestPage];
          return newCache;
        }
        return newCache;
      });

      setTotalPages(result.totalPages);
      setTotalItems(result.totalItems);

      return result;
    },
    [cache, fetchData, pageSize, cacheSize]
  );

  const prefetchPages = useCallback(
    (
      currentPage: number,
      additionalParams: Omit<P, "page" | "start" | "end" | "size">
    ) => {
      const pagesToPrefetch = [
        currentPage - 2,
        currentPage - 1,
        currentPage + 1,
        currentPage + 2,
      ].filter((p) => p > 0 && p <= totalPages && !cache[p]);

      pagesToPrefetch.forEach((p) => {
        loadPage(p, additionalParams);
      });
    },
    [cache, loadPage, totalPages]
  );

  const clearCache = useCallback(() => {
    setCache({});
  }, []);

  return {
    loadPage,
    prefetchPages,
    clearCache,
    totalPages,
    totalItems,
  };
}
