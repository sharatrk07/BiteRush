import { useState } from 'react'
import { Field } from '../components/Field'
import { addBooking, bookingStore, cancelBooking, checkBooking, localDate, MAX_DAYS_AHEAD, slotState, SLOTS, type Booking, type BookingInput } from '../lib/bookings'
import { dayLabel, slotLabel } from '../lib/format'
import type { Errors } from '../lib/validate'

export default function Book() {
  const bookings = bookingStore.use()
  const today = localDate()
  const lastDay = new Date()
  lastDay.setDate(lastDay.getDate() + MAX_DAYS_AHEAD)
  const [form, setForm] = useState<BookingInput>({ name: '', phone: '', date: today, time: '', guests: 2 })
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState<Booking | null>(null)
  const set = (patch: Partial<BookingInput>) => {
    setForm({ ...form, ...patch })
    setDone(null)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = checkBooking(form, bookings)
    setErrors(found)
    if (Object.keys(found).length) return
    setDone(addBooking(form))
    setForm({ ...form, time: '' })
  }

  return (
    <>
      <h1 className="page">Book a table</h1>
      <div className="split">
        <form className="panel" onSubmit={submit} noValidate>
          <Field label="Name" error={errors.name}><input className="inp" value={form.name} autoComplete="name" onChange={(e) => set({ name: e.target.value })} /></Field>
          <Field label="Mobile number" error={errors.phone}><input className="inp" value={form.phone} inputMode="tel" autoComplete="tel" onChange={(e) => set({ phone: e.target.value })} /></Field>
          <div className="two">
            <Field label="Date" error={errors.date}><input className="inp" type="date" min={today} max={localDate(lastDay)} value={form.date} onChange={(e) => set({ date: e.target.value, time: '' })} /></Field>
            <Field label="Guests" error={errors.guests}>
              <select className="inp" value={form.guests} onChange={(e) => set({ guests: Number(e.target.value) })}>
                {Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i ? 'people' : 'person'}</option>)}
              </select>
            </Field>
          </div>
          <span className="legend">Time</span>
          <div className="slots" role="group" aria-label="Time">
            {SLOTS.map((t) => {
              const state = slotState(form.date, t, bookings)
              return <button type="button" key={t} className={`slot${form.time === t ? ' on' : ''}`} disabled={state !== 'open'} aria-pressed={form.time === t} title={state === 'open' ? '' : state} onClick={() => set({ time: t })}>{slotLabel(t)}</button>
            })}
          </div>
          {errors.time && <small className="msg" role="alert">{errors.time}</small>}
          <button className="btn wide">Confirm booking</button>
          {done && <p className="success" role="status">✅ Table booked: {done.id}, {dayLabel(done.date)} at {slotLabel(done.time)} for {done.guests}.</p>}
          <p className="note">Demo only. Bookings are kept in this browser.</p>
        </form>
        <aside className="panel">
          <h2>Your bookings</h2>
          {bookings.length === 0 && <p className="muted">No bookings yet.</p>}
          <ul className="history">
            {bookings.map((b) => (
              <li key={b.id} className={b.cancelled ? 'off' : ''}>
                <b>{b.id}</b><span>{dayLabel(b.date)}, {slotLabel(b.time)}</span><span>{b.guests} guests</span>
                {b.cancelled ? <span>Cancelled</span> : <button className="link" onClick={() => cancelBooking(b.id)}>Cancel</button>}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  )
}
