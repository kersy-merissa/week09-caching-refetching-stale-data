# Week 09 – Day 5: Caching, Refetching & Stale Data Strategies

Mini-shop built with React, TanStack Query (React Query), React Router and DummyJSON.

## How to run
npm install
npm run dev

Open the React Query Devtools (flower icon, bottom corner) and the browser Console to see
`[fetched]` logs for every request.

## Classwork – Tune the mini-shop's cache
| Task | Where |
|---|---|
| 1. Observe defaults | CACHE.md |
| 2. Freshness policy (key factories + queryOptions) | src/lib/queryConfig.js, src/queries/productQueries.js, CACHE.md |
| 3. Polling order status (5s, stops at "delivered") | src/components/OrderStatus.jsx, src/api/orders.js |
| 4. Optimistic favourite with rollback | src/hooks/useToggleFavourite.js, src/components/FavouriteButton.jsx |
| 5. Instant details with initialData | src/pages/ProductDetailPage.jsx |
| 6. HTTP cache check | CACHE.md |

Note: DummyJSON does not save changes, so favourites are stored in localStorage
(src/api/favouritesStore.js) and treated as the server. The PATCH request is still sent,
so the mutation fails when the browser is offline and the rollback can be tested.

## Self-check answers
1. **Stale-while-revalidate:** show the saved (maybe old) data immediately, fetch fresh data
   in the background, then update the screen when it arrives. The user rarely waits.
2. **staleTime vs gcTime:** staleTime is how long data counts as fresh (no automatic refetch),
   default 0. gcTime is how long unused data stays in memory before it is deleted, default
   5 minutes. staleTime = "when should I check again?", gcTime = "when can I forget this?".
3. **Refetch triggers:** a component using the query mounts, the window regains focus,
   the network reconnects, and a refetchInterval (polling). Also invalidateQueries and refetch().
4. **staleTime suggestions:** country list – Infinity or hours (it almost never changes);
   product details – about 5 minutes (changes slowly, small cost if slightly old);
   order status – 0 with polling (live data, users need the real status).
5. **Invalidate vs setQueryData:** invalidate when the server should be the source of truth
   or many queries are affected (simple, one extra request). Use setQueryData when the
   mutation response already contains the updated data (no extra request). Often both.
6. **Optimistic update steps:** cancelQueries → snapshot with getQueryData → setQueryData
   with the new value (new objects, no mutation) → return the snapshot as context →
   onError: restore the snapshot → onSettled: invalidateQueries.
7. **Caching layers outside React:** browser HTTP cache (Cache-Control), CDN edge servers,
   service workers, and server caches such as Redis.