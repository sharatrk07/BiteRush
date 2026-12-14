import { createStore } from './store'
import type { CartLine } from './cart'
import { isLines } from './cart'
import { isName, isPhone, isPincode, type Errors } from './validate'

export interface Address {
  name: string
  phone: string
  street: string
  pincode: string
}

export type Payment = 'UPI' | 'Card' | 'Cash'

export interface Order {
  id: string
  createdAt: string
  lines: CartLine[]
  total: number
  address: Address
  payment: Payment
  cancelled?: boolean
}

export const STAGES = [
  { label: 'Placed', icon: '🧾', after: 0 },
  { label: 'Preparing', icon: '👨‍🍳', after: 1 },
  { label: 'On the way', icon: '🛵', after: 3 },
  { label: 'Delivered', icon: '🏠', after: 6 },
] as const

/** The demo has no kitchen, so the stage follows the minutes since the order was placed. */
export function stageOf(order: Order, now = Date.now()): number {
  const minutes = (now - new Date(order.createdAt).getTime()) / 60000
  let stage = 0
  STAGES.forEach((s, i) => {
    if (minutes >= s.after) stage = i
  })
  return stage
}

export const statusOf = (order: Order, now = Date.now()) => (order.cancelled ? 'Cancelled' : STAGES[stageOf(order, now)].label)
export const canCancel = (order: Order, now = Date.now()) => !order.cancelled && stageOf(order, now) === 0

export function checkAddress(a: Address): Errors {
  const errors: Errors = {}
  if (!isName(a.name)) errors.name = 'Enter your name'
  if (!isPhone(a.phone)) errors.phone = 'Enter a 10-digit mobile number'
  if (a.street.trim().length < 8) errors.street = 'Enter your house number and street'
  if (!isPincode(a.pincode)) errors.pincode = 'Enter a 6-digit PIN code'
  return errors
}

const isOrders = (v: unknown): v is Order[] => Array.isArray(v) && v.every((o) => o && typeof o.id === 'string' && typeof o.total === 'number' && isLines(o.lines) && o.address)

export const orderStore = createStore<Order[]>('biterush.orders', [], isOrders)

export function placeOrder(lines: CartLine[], total: number, address: Address, payment: Payment): Order {
  const orders = orderStore.get()
  const order: Order = { id: String(1001 + orders.length), createdAt: new Date().toISOString(), lines, total, address, payment }
  orderStore.set([order, ...orders])
  return order
}

export const cancelOrder = (id: string) => orderStore.set(orderStore.get().map((o) => (o.id === id && canCancel(o) ? { ...o, cancelled: true } : o)))
