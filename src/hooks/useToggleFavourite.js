import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateFavourite } from '../api/products';
import { productKeys } from '../queries/productQueries';

export function useToggleFavourite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateFavourite,

    onMutate: async ({ id, favourite }) => {
      // 1. Stop in-flight refetches so they don't overwrite our change.
      await queryClient.cancelQueries({ queryKey: productKeys.all });

      // 2. Snapshot the current cache (every list page + the detail).
      const previousLists = queryClient.getQueriesData({ queryKey: productKeys.lists() });
      const previousDetail = queryClient.getQueryData(productKeys.detail(id));

      // 3. Optimistic change, with NEW objects/arrays (never mutate).
      queryClient.setQueriesData({ queryKey: productKeys.lists() }, (old) =>
        old
          ? {
              ...old,
              products: old.products.map((p) => (p.id === id ? { ...p, favourite } : p)),
            }
          : old
      );
      queryClient.setQueryData(productKeys.detail(id), (old) =>
        old ? { ...old, favourite } : old
      );

      // 4. Return the snapshot as context for rollback.
      return { previousLists, previousDetail, id };
    },

    onError: (_error, _variables, context) => {
      // 5. Roll back to the snapshot.
      if (!context) return;
      context.previousLists.forEach(([key, data]) => queryClient.setQueryData(key, data));
      queryClient.setQueryData(productKeys.detail(context.id), context.previousDetail);
    },

    onSettled: () => {
      // 6. Sync with the "server" whether it worked or failed.
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
}