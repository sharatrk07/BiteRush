import { describe, expect, it } from 'vitest'
import { checkBooking, slotState, TABLES_PER_SLOT, type Booking } from './bookings'

const now = new Date('2026-12-14T15:00')
const input = { name: 'Asha', phone: '+91 98765 43210', date: '2026-12-15', time: '19:00', guests: 4 }
const taken = (n: number): Booking[] => Array.from({ length: n }, (_, i) => ({ ...input, id: `T${i}` }))

describe('table booking', () => {
  it('accepts a good request', () => {
    expect(checkBooking(input, [], now)).toEqual({})
  })
  it('closes a slot when every table is taken, and reopens it after a cancellation', () => {
    const full = taken(TABLES_PER_SLOT)
    expect(slotState(input.date, input.time, full, now)).toBe('full')
    expect(checkBooking(input, full, now).time).toBeDefined()
    full[0].cancelled = true
    expect(slotState(input.date, input.time, full, now)).toBe('open')
  })
  it('refuses times that have passed and dates out of range', () => {
    expect(slotState('2026-12-14', '13:00', [], now)).toBe('past')
    expect(checkBooking({ ...input, date: '2026-12-13' }, [], now).date).toBeDefined()
    expect(checkBooking({ ...input, date: '2027-03-01' }, [], now).date).toBeDefined()
  })
  it('asks for a name, a mobile number, a time and a sensible group size', () => {
    expect(Object.keys(checkBooking({ ...input, name: '', phone: '123', time: '', guests: 40 }, [], now))).toEqual(['name', 'phone', 'guests', 'time'])
  })
})
