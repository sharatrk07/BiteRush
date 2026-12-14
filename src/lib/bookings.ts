import { createStore } from './store'
import { isName, isPhone, type Errors } from './validate'

export interface BookingInput {
  name: string
  phone: string
  date: string
  time: string
  guests: number
}

export interface Booking extends BookingInput {
  id: string
  cancelled?: boolean
}

export const SLOTS = ['12:00', '13:00', '14:00', '18:00', '19:00', '20:00', '21:00', '21:30']
export const TABLES_PER_SLOT = 4
export const MAX_DAYS_AHEAD = 30

/** yyyy-mm-dd in the visitor's own time zone. */
export function localDate(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function slotState(date: string, time: string, bookings: Booking[], now = new Date()): 'open' | 'full' | 'past' {
  if (date && new Date(`${date}T${time}`) <= now) return 'past'
  const taken = bookings.filter((b) => !b.cancelled && b.date === date && b.time === time).length
  return taken >= TABLES_PER_SLOT ? 'full' : 'open'
}

export function checkBooking(input: BookingInput, bookings: Booking[], now = new Date()): Errors {
  const errors: Errors = {}
  if (!isName(input.name)) errors.name = 'Enter your name'
  if (!isPhone(input.phone)) errors.phone = 'Enter a 10-digit mobile number'
  const last = new Date(now)
  last.setDate(last.getDate() + MAX_DAYS_AHEAD)
  if (!input.date || input.date < localDate(now) || input.date > localDate(last)) errors.date = `Choose a date in the next ${MAX_DAYS_AHEAD} days`
  if (input.guests < 1 || input.guests > 10) errors.guests = 'Choose 1 to 10 guests'
  if (!input.time) errors.time = 'Choose a time'
  else if (!errors.date && slotState(input.date, input.time, bookings, now) !== 'open') errors.time = 'That time is no longer available'
  return errors
}

const isBookings = (v: unknown): v is Booking[] => Array.isArray(v) && v.every((b) => b && typeof b.id === 'string' && typeof b.date === 'string' && typeof b.time === 'string')

export const bookingStore = createStore<Booking[]>('biterush.bookings', [], isBookings)

export function addBooking(input: BookingInput): Booking {
  const bookings = bookingStore.get()
  const booking = { ...input, id: `T${101 + bookings.length}` }
  bookingStore.set([booking, ...bookings])
  return booking
}

export const cancelBooking = (id: string) => bookingStore.set(bookingStore.get().map((b) => (b.id === id ? { ...b, cancelled: true } : b)))
