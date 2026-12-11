import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { categoriesQuery, productListQuery } from '../queries/productQueries';
import { PAGE_SIZE } from '../api/products';
import ProductCard from '../components/ProductCard';
import FetchStatus from '../components/FetchStatus';

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');

  const categories = useQuery(categoriesQuery());
  const products = useQuery({
    ...productListQuery({ page, category }),
    placeholderData: keepPreviousData, // keep old page visible while the next loads
  });

  const totalPages = products.data ? Math.ceil(products.data.total / PAGE_SIZE) : 1;

  return (
    <section>
      <h2>Products</h2>

      <label>
        Category:{' '}
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All</option>
          {categories.data?.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <FetchStatus query={products} />

      {products.isPending && <p>Loading products…</p>}
      {products.isError && <p className="error">Error: {products.error.message}</p>}

      {products.data && (
        <>
          <ul className="grid" style={{ opacity: products.isPlaceholderData ? 0.5 : 1 }}>
            {products.data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
          <div className="pager">
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
              ← Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
              Next →
            </button>
          </div>
        </>
      )}
    </section>
  );
}