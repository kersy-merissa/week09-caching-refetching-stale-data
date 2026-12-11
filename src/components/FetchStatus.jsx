// Shows when a query is fetching in the background and how old the data is.
export default function FetchStatus({ query }) {
  const updated = query.dataUpdatedAt
    ? new Date(query.dataUpdatedAt).toLocaleTimeString()
    : '—';
  return (
    <p className="status">
      {query.isFetching ? '🔄 Refreshing in background…' : '✅ Up to date'} · last fetched {updated}
      {query.isStale ? ' · stale' : ' · fresh'}
    </p>
  );
}