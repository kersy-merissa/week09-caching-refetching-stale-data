import { QueryCache, QueryClient } from '@tanstack/react-query';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

// Our freshness policy. Every value is explained in CACHE.md.
export const freshness = {
  categories: { staleTime: HOUR, gcTime: 24 * HOUR }, // static reference data
  productList: { staleTime: MINUTE, gcTime: 10 * MINUTE }, // prices/stock change slowly
  productDetail: { staleTime: 5 * MINUTE, gcTime: 10 * MINUTE }, // slowly changing
  orderStatus: { staleTime: 0, gcTime: MINUTE }, // live and critical
};

export const queryClient = new QueryClient({
  // Log every successful fetch so we can record refetches (Task 1).
  queryCache: new QueryCache({
    onSuccess: (_data, query) => {
      console.log('[fetched]', JSON.stringify(query.queryKey), new Date().toLocaleTimeString());
    },
  }),
  // App-wide defaults. Each query can override them.
  defaultOptions: {
    queries: {
      staleTime: 30 * SECOND,
      gcTime: 5 * MINUTE,
      refetchOnMount: true,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      retry: 1,
    },
  },
});