import { Link, useParams } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { productDetailQuery, productKeys } from '../queries/productQueries';
import FavouriteButton from '../components/FavouriteButton';
import FetchStatus from '../components/FetchStatus';

export default function ProductDetailPage() {
  const id = Number(useParams().id);
  const queryClient = useQueryClient();

  // Find this product in ANY cached list page (Task 5: instant details).
  function findInLists() {
    const lists = queryClient.getQueriesData({ queryKey: productKeys.lists() });
    for (const [key, data] of lists) {
      const product = data?.products.find((p) => p.id === id);
      if (product) return { product, key };
    }
    return undefined;
  }

  const product = useQuery({
    ...productDetailQuery(id),
    initialData: () => findInLists()?.product,
    // Tell React Query how old that list data is, so staleTime still works.
    initialDataUpdatedAt: () => {
      const found = findInLists();
      return found ? queryClient.getQueryState(found.key)?.dataUpdatedAt : undefined;
    },
  });

  if (product.isPending) return <p>Loading product…</p>;
  if (product.isError) return <p className="error">Error: {product.error.message}</p>;

  const p = product.data;

  return (
    <section>
      <Link to="/">← Back to products</Link>
      <FetchStatus query={product} />
      <h2>
        {p.title} <FavouriteButton product={p} />
      </h2>
      <img src={p.thumbnail} alt={p.title} width="250" />
      <p>
        <strong>${p.price}</strong> · {p.category} · rating {p.rating} · {p.stock} in stock
      </p>
      <p>{p.description}</p>
    </section>
  );
}