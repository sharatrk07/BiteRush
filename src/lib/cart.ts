import { createStore } from './store'
import { extrasFor, findDish, sizesFor } from '../data/menu'

export interface CartLine {
  dishId: string
  size: string
  extras: string[]
  qty: number
}

export const GST_RATE = 0.05
export const DELIVERY_FEE = 30
export const FREE_DELIVERY_FROM = 499
export const MAX_QTY = 20

export const COUPONS: Record<string, { label: string; min: number; discount: (subtotal: number) => number }> = {
  BITE50: { label: '₹50 off orders of ₹299 or more', min: 299, discount: () => 50 },
  FIRST10: { label: '10% off, up to ₹100', min: 199, discount: (s) => Math.min(100, Math.round(s * 0.1)) },
}

export const lineKey = (l: Pick<CartLine, 'dishId' | 'size' | 'extras'>) => `${l.dishId}|${l.size}|${[...l.extras].sort().join(',')}`

export function unitPrice(line: Pick<CartLine, 'dishId' | 'size' | 'extras'>): number {
  const dish = findDish(line.dishId)
  if (!dish) return 0
  const size = sizesFor(dish).find((o) => o.id === line.size)?.price ?? 0
  const extras = extrasFor(dish).filter((o) => line.extras.includes(o.id)).reduce((sum, o) => sum + o.price, 0)
  return dish.price + size + extras
}

/** Short text such as "Large, Extra cheese". */
export function lineNote(line: CartLine): string {
  const dish = findDish(line.dishId)
  if (!dish) return ''
  const size = line.size === 'regular' ? undefined : sizesFor(dish).find((o) => o.id === line.size)?.label
  return [size, ...extrasFor(dish).filter((o) => line.extras.includes(o.id)).map((o) => o.label)].filter(Boolean).join(', ')
}

export function totals(lines: CartLine[], code = '') {
  const subtotal = lines.reduce((sum, l) => sum + unitPrice(l) * l.qty, 0)
  const coupon = COUPONS[code]
  const discount = coupon && subtotal >= coupon.min ? coupon.discount(subtotal) : 0
  const gst = Math.round((subtotal - discount) * GST_RATE)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE
  return { subtotal, discount, gst, delivery, total: subtotal - discount + gst + delivery }
}

export function addLine(lines: CartLine[], line: CartLine): CartLine[] {
  const key = lineKey(line)
  if (!lines.some((l) => lineKey(l) === key)) return [...lines, { ...line, qty: Math.min(MAX_QTY, line.qty) }]
  return lines.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + line.qty) } : l))
}

export function setQty(lines: CartLine[], key: string, qty: number): CartLine[] {
  if (qty <= 0) return lines.filter((l) => lineKey(l) !== key)
  return lines.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l))
}

export const isLines = (v: unknown): v is CartLine[] =>
  Array.isArray(v) && v.every((l) => l && typeof l.dishId === 'string' && !!findDish(l.dishId) && typeof l.size === 'string' && Array.isArray(l.extras) && typeof l.qty === 'number')

export const cartStore = createStore<CartLine[]>('biterush.cart', [], isLines)
export const couponStore = createStore<string>('biterush.coupon', '', (v): v is string => typeof v === 'string')

export const addToCart = (dishId: string, size = 'regular', extras: string[] = [], qty = 1) => cartStore.set(addLine(cartStore.get(), { dishId, size, extras, qty }))
export const changeQty = (key: string, qty: number) => cartStore.set(setQty(cartStore.get(), key, qty))
