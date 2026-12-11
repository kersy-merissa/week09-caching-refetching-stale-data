# CACHE.md – Tuning the mini-shop's cache

## Task 1 – Observing refetches
Recorded with the React Query Devtools open and the `[fetched]` logs in the Console.

| Action | Query refetched | Trigger | What I saw |
|---|---|---|---|
| First page load | categories, products list | mount (no cache yet) | Both fetched once |
| Open a product, back within 1 min | none | — | List still fresh (staleTime 1 min), shown from cache |
| Back after more than 1 min | products list | refetchOnMount | Old list shown instantly, then refreshed in background |
| Switch browser tab and back (list stale) | products list | refetchOnWindowFocus | "Refreshing in background…" appeared briefly |
| Switch tab and back (categories) | none | — | Categories are fresh for 1 hour, not refetched |
| Network Offline → Online | stale active queries | refetchOnReconnect | Refetched when back online |
| Order status page | order status | refetchInterval (5s) | Fetched every 5s, stopped at "delivered" |
| Click ♥ | products list + detail | invalidateQueries (onSettled) | Refetched after the mutation finished |
| Next page | products list page 2 | new query key | Page 1 stayed visible (faded) until page 2 loaded |

## Task 2 – Freshness policy
Implemented in `src/lib/queryConfig.js` and `src/queries/productQueries.js`
(query-key factories + `queryOptions`).

| Query | Key | staleTime | gcTime | Justification |
|---|---|---|---|---|
| Categories | `['categories']` | 1 hour | 24 hours | Reference data that almost never changes |
| Product list | `['products','list',{page,category}]` | 1 minute | 10 minutes | Prices and stock change slowly; fresh enough while browsing |
| Product detail | `['products','detail',id]` | 5 minutes | 10 minutes | Details rarely change; seeded from the list cache |
| Order status | `['orders',id,'status']` | 0 | 1 minute | Live, critical data: polling + always refetch on focus |
| App default | (all others) | 30 seconds | 5 minutes | Safe middle ground; each query overrides it |

Favourites are the user's own changes, so the cache is updated immediately
(optimistic update) and then invalidated to match the server.

## Task 6 – HTTP cache check
In the Network tab (refresh with the cache enabled):

| Request | Size column | Notes |
|---|---|---|
| cdn.dummyjson.com product image 1 | (memory cache) | Not downloaded again |
| cdn.dummyjson.com product image 2 | (disk cache) | Loaded from disk |
| cdn.dummyjson.com product image 3 | (memory cache) | Not downloaded again |

Cache-Control header I inspected (product image from cdn.dummyjson.com):
`cache-control: PASTE THE VALUE YOU SAW HERE`

Meaning: `max-age` is how many seconds the browser may reuse the response without asking
the server again. This cache is controlled by the server's headers, not by React Query.