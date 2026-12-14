import { beforeEach, describe, expect, it } from 'vitest'
import { canCancel, cancelOrder, checkAddress, orderStore, placeOrder, stageOf, statusOf } from './orders'
import { orderStats } from './stats'

const address = { name: 'Asha', phone: '9876543210', street: '12, 4th Cross Road', pincode: '560068' }
const lines = [{ dishId: 'classic-burger', size: 'regular', extras: [], qty: 2 }]

beforeEach(() => orderStore.set([]))

describe('orders', () => {
  it('moves through the stages with time', () => {
    const order = placeOrder(lines, 340, address, 'UPI')
    const at = (minutes: number) => statusOf(order, new Date(order.createdAt).getTime() + minutes * 60000)
    expect([at(0), at(2), at(4), at(10)]).toEqual(['Placed', 'Preparing', 'On the way', 'Delivered'])
    expect(stageOf(order, new Date(order.createdAt).getTime() - 1000)).toBe(0)
  })
  it('can be cancelled only before cooking starts', () => {
    const order = placeOrder(lines, 340, address, 'Cash')
    expect(canCancel(order, new Date(order.createdAt).getTime() + 5 * 60000)).toBe(false)
    cancelOrder(order.id)
    expect(statusOf(orderStore.get()[0])).toBe('Cancelled')
  })
  it('numbers orders and keeps the newest first', () => {
    placeOrder(lines, 100, address, 'UPI')
    placeOrder(lines, 200, address, 'UPI')
    expect(orderStore.get().map((o) => o.id)).toEqual(['1002', '1001'])
  })
  it('leaves cancelled orders out of the sales figures', () => {
    placeOrder(lines, 100, address, 'UPI')
    const second = placeOrder(lines, 200, address, 'UPI')
    cancelOrder(second.id)
    expect(orderStats(orderStore.get())).toMatchObject({ orders: 1, sales: 100, average: 100, top: [{ name: 'Classic Burger', qty: 2 }] })
  })
  it('checks the address', () => {
    expect(checkAddress(address)).toEqual({})
    expect(Object.keys(checkAddress({ name: '', phone: '12345', street: 'x', pincode: '000' }))).toEqual(['name', 'phone', 'street', 'pincode'])
  })
})
