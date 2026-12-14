import { findDish } from '../data/menu'
import type { Order } from './orders'

/** Sales figures for the admin page. Cancelled orders are not counted. */
export function orderStats(orders: Order[]) {
  const live = orders.filter((o) => !o.cancelled)
  const sold = new Map<string, number>()
  for (const line of live.flatMap((o) => o.lines)) sold.set(line.dishId, (sold.get(line.dishId) ?? 0) + line.qty)
  const top = [...sold].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, qty]) => ({ name: findDish(id)?.name ?? id, qty }))
  const sales = live.reduce((sum, o) => sum + o.total, 0)
  return { orders: live.length, sales, average: live.length ? Math.round(sales / live.length) : 0, top }
}
