import type { Order } from '../lib/orders'

const address = { name: 'Sample customer', phone: '9000000000', street: 'Sample address', pincode: '560068' }
const make = (id: string, hoursAgo: number, total: number, lines: [string, number][], cancelled = false): Order => ({
  id, total, address, payment: 'UPI', cancelled,
  createdAt: new Date(Date.now() - hoursAgo * 3_600_000).toISOString(),
  lines: lines.map(([dishId, qty]) => ({ dishId, qty, size: 'regular', extras: [] })),
})

/** Made-up orders so the admin page has something to show. */
export const SAMPLE_ORDERS: Order[] = [
  make('S-04', 2, 394, [['classic-burger', 2], ['peri-fries', 1]]),
  make('S-03', 4, 291, [['farmhouse', 1]]),
  make('S-02', 6, 448, [['alfredo', 2]]),
  make('S-01', 8, 344, [['pepperoni', 1]], true),
]
