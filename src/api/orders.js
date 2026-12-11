import { wait } from './client';

// Fake order status: every call moves the order one step forward.
export const ORDER_STEPS = ['placed', 'packed', 'shipped', 'out for delivery', 'delivered'];

let callCount = 0;

export async function fetchOrderStatus(orderId) {
  await wait(300);
  const step = Math.min(callCount, ORDER_STEPS.length - 1);
  callCount += 1;
  return { orderId, status: ORDER_STEPS[step], checkedAt: new Date().toISOString() };
}

export function resetFakeOrder() {
  callCount = 0;
}