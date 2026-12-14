import { describe, expect, it } from 'vitest'
import { addLine, lineKey, setQty, totals, unitPrice, type CartLine } from './cart'

const burger: CartLine = { dishId: 'classic-burger', size: 'regular', extras: [], qty: 2 }
const fries: CartLine = { dishId: 'peri-fries', size: 'regular', extras: [], qty: 1 }

describe('prices', () => {
  it('adds size and extras to the base price', () => {
    expect(unitPrice({ dishId: 'farmhouse', size: 'large', extras: ['cheese', 'olives'] })).toBe(249 + 200 + 60 + 30)
  })
  it('ignores sizes and extras a dish does not have', () => {
    expect(unitPrice({ dishId: 'cola', size: 'large', extras: ['cheese'] })).toBe(49)
  })
})

describe('totals', () => {
  it('applies discount, GST and delivery', () => {
    expect(totals([burger, fries], 'BITE50')).toEqual({ subtotal: 397, discount: 50, gst: 17, delivery: 30, total: 394 })
  })
  it('does not apply a coupon below its minimum or an unknown code', () => {
    expect(totals([fries], 'BITE50').discount).toBe(0)
    expect(totals([burger], 'NOPE').discount).toBe(0)
  })
  it('caps the percentage coupon and gives free delivery on large orders', () => {
    const big = totals([{ dishId: 'pepperoni', size: 'large', extras: [], qty: 4 }], 'FIRST10')
    expect(big.discount).toBe(100)
    expect(big.delivery).toBe(0)
  })
  it('is zero for an empty cart', () => {
    expect(totals([]).total).toBe(0)
  })
})

describe('cart lines', () => {
  it('merges the same choice and keeps different choices apart', () => {
    let lines = addLine([], burger)
    lines = addLine(lines, { ...burger, qty: 1 })
    lines = addLine(lines, { ...burger, extras: ['cheese'], qty: 1 })
    expect(lines.map((l) => l.qty)).toEqual([3, 1])
  })
  it('treats extras in any order as the same choice', () => {
    expect(lineKey({ dishId: 'farmhouse', size: 'regular', extras: ['olives', 'cheese'] })).toBe(lineKey({ dishId: 'farmhouse', size: 'regular', extras: ['cheese', 'olives'] }))
  })
  it('limits quantity and removes a line at zero', () => {
    expect(setQty([burger], lineKey(burger), 99)[0].qty).toBe(20)
    expect(setQty([burger], lineKey(burger), 0)).toEqual([])
  })
})
