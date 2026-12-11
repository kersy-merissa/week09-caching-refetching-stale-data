import { queryOptions } from '@tanstack/react-query';
import { fetchCategories, fetchProduct, fetchProducts } from '../api/products';
import { fetchOrderStatus } from '../api/orders';
import { freshness } from '../lib/queryConfig';

// Query-key factory: all keys are built in ONE place,
// so invalidation always matches the right queries.
export const productKeys = {
  all: ['products'],
  lists: () => [...productKeys.all, 'list'],
  list: (filters) => [...productKeys.lists(), filters],
  details: () => [...productKeys.all, 'detail'],
  detail: (id) => [...productKeys.details(), id],
};

export const categoryKeys = {
  all: ['categories'],
};

export const orderKeys = {
  status: (orderId) => ['orders', orderId, 'status'],
};

// queryOptions keep key + function + freshness together.
export const categoriesQuery = () =>
  queryOptions({
    queryKey: categoryKeys.all,
    queryFn: fetchCategories,
    ...freshness.categories,
  });

export const productListQuery = (filters) =>
  queryOptions({
    queryKey: productKeys.list(filters),
    queryFn: () => fetchProducts(filters),
    ...freshness.productList,
  });

export const productDetailQuery = (id) =>
  queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProduct(id),
    ...freshness.productDetail,
  });

export const orderStatusQuery = (orderId) =>
  queryOptions({
    queryKey: orderKeys.status(orderId),
    queryFn: () => fetchOrderStatus(orderId),
    ...freshness.orderStatus,
    refetchOnWindowFocus: 'always', // critical data: always check on focus
  });