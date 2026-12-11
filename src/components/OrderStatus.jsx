import { useQuery, useQueryClient } from '@tanstack/react-query';
import { orderStatusQuery } from '../queries/productQueries';
import { ORDER_STEPS, resetFakeOrder } from '../api/orders';

const ORDER_ID = 'A1001';

export default function OrderStatus() {
  const queryClient = useQueryClient();
  const order = useQuery({
    ...orderStatusQuery(ORDER_ID),
    // Poll every 5 seconds until the order is delivered.
    refetchInterval: (query) => (query.state.data?.status === 'delivered' ? false : 5000),
    refetchIntervalInBackground: false, // pause in hidden tabs
  });

  function restart() {
    resetFakeOrder();
    queryClient.resetQueries({ queryKey: orderStatusQuery(ORDER_ID).queryKey });
  }

  if (order.isPending) return <p>Loading order…</p>;
  if (order.isError) return <p className="error">Could not load order status.</p>;

  const current = ORDER_STEPS.indexOf(order.data.status);

  return (
    <section>
      <h2>Order {ORDER_ID}</h2>
      <ol className="steps">
        {ORDER_STEPS.map((step, index) => (
          <li key={step} className={index <= current ? 'done' : ''}>
            {step}
          </li>
        ))}
      </ol>
      <p>
        Status: <strong>{order.data.status}</strong>{' '}
        {order.data.status === 'delivered' ? '(polling stopped)' : '(checking every 5s)'}
      </p>
      <p className="status">
        Last checked {new Date(order.dataUpdatedAt).toLocaleTimeString()}
        {order.isFetching && ' · 🔄 checking…'}
      </p>
      <button onClick={restart}>Restart demo order</button>
    </section>
  );
}