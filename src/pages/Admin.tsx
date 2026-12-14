import { useState } from 'react'
import { findDish } from '../data/menu'
import { SAMPLE_ORDERS } from '../data/sample'
import { bookingStore, cancelBooking } from '../lib/bookings'
import { dayLabel, fullTime, slotLabel } from '../lib/format'
import { orderStore, statusOf } from '../lib/orders'
import { orderStats } from '../lib/stats'

export default function Admin() {
  const mine = orderStore.use()
  const bookings = bookingStore.use()
  const [sample, setSample] = useState(true)
  const orders = sample ? [...mine, ...SAMPLE_ORDERS] : mine
  const stats = orderStats(orders)
  const most = stats.top[0]?.qty ?? 1

  return (
    <>
      <h1 className="page">Admin dashboard</h1>
      <p className="note">Demo page. It shows orders and bookings made in this browser, so it needs no password or server.</p>
      <label className="chip"><input type="checkbox" checked={sample} onChange={(e) => setSample(e.target.checked)} /> Include sample orders</label>
      <div className="tiles">
        <div><span>Orders</span><b>{stats.orders}</b></div>
        <div><span>Sales</span><b>₹{stats.sales.toLocaleString('en-IN')}</b></div>
        <div><span>Average order</span><b>₹{stats.average}</b></div>
        <div><span>Active bookings</span><b>{bookings.filter((b) => !b.cancelled).length}</b></div>
      </div>
      <div className="split">
        <section className="panel scroll">
          <h2>Orders</h2>
          <table>
            <thead><tr><th>Order</th><th>Items</th><th>Total</th><th>Placed</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}><td>#{o.id}</td><td>{o.lines.map((l) => `${findDish(l.dishId)?.name} ×${l.qty}`).join(', ')}</td><td>₹{o.total}</td><td>{fullTime(o.createdAt)}</td><td>{statusOf(o)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
        <aside className="panel">
          <h2>Top dishes</h2>
          {stats.top.map((t) => (
            <div className="bar-row" key={t.name}><span>{t.name}</span><div><i style={{ width: `${(t.qty / most) * 100}%` }} /></div><b>{t.qty}</b></div>
          ))}
          <h2>Bookings</h2>
          {bookings.length === 0 && <p className="muted">No bookings yet.</p>}
          <ul className="history">
            {bookings.map((b) => (
              <li key={b.id} className={b.cancelled ? 'off' : ''}><b>{b.id}</b><span>{b.name} · {b.guests}</span><span>{dayLabel(b.date)}, {slotLabel(b.time)}</span>{b.cancelled ? <span>Cancelled</span> : <button className="link" onClick={() => cancelBooking(b.id)}>Cancel</button>}</li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  )
}
