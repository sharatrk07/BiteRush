import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Empty } from '../components/Bits'
import { findDish } from '../data/menu'
import { addLine, cartStore, lineKey, lineNote } from '../lib/cart'
import { canCancel, cancelOrder, orderStore, stageOf, STAGES, statusOf, type Order } from '../lib/orders'
import { cartOpen } from '../lib/ui'
import { fullTime } from '../lib/format'

/** Re-render every few seconds so the status moves on by itself. */
function useNow(every = 5000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), every)
    return () => clearInterval(timer)
  }, [every])
  return now
}

function Summary({ order }: { order: Order }) {
  return (
    <ul className="plain">
      {order.lines.map((l) => <li key={lineKey(l)}>{l.qty} × {findDish(l.dishId)?.name} <span className="muted">{lineNote(l)}</span></li>)}
    </ul>
  )
}

export default function Orders() {
  const { id } = useParams()
  const orders = orderStore.use()
  const navigate = useNavigate()
  const now = useNow()
  const order = id ? orders.find((o) => o.id === id) : orders[0]

  if (!order) return <Empty icon="🧾" title={id ? 'Order not found' : 'No orders yet'}><Link className="btn" to="/menu">Order something tasty</Link></Empty>

  const stage = stageOf(order, now)
  const reorder = (o: Order) => {
    cartStore.set(o.lines.reduce(addLine, cartStore.get()))
    cartOpen.set(true)
  }

  return (
    <>
      <h1 className="page">Track order</h1>
      <section className="panel">
        <span className="badge">DEMO ORDER</span>
        <h2>Order #{order.id} · {statusOf(order, now)}</h2>
        <p className="muted">{fullTime(order.createdAt)} · ₹{order.total} · {order.payment} · to {order.address.street}</p>
        {!order.cancelled && (
          <ol className="steps">
            {STAGES.map((s, i) => <li key={s.label} className={i <= stage ? 'done' : ''} aria-current={i === stage ? 'step' : undefined}><i aria-hidden>{s.icon}</i>{s.label}</li>)}
          </ol>
        )}
        <Summary order={order} />
        <div className="row">
          <button className="btn" onClick={() => reorder(order)}>Order again</button>
          {canCancel(order, now) && <button className="btn ghost" onClick={() => cancelOrder(order.id)}>Cancel order</button>}
        </div>
        <p className="note">This demo moves through the stages in about six minutes.</p>
      </section>
      {orders.length > 1 && (
        <section className="panel">
          <h2>Order history</h2>
          <ul className="history">
            {orders.map((o) => (
              <li key={o.id}>
                <button className="link" onClick={() => navigate(`/orders/${o.id}`)}>#{o.id}</button>
                <span>{fullTime(o.createdAt)}</span>
                <span>₹{o.total}</span>
                <span>{statusOf(o, now)}</span>
                <button className="link" onClick={() => reorder(o)}>Order again</button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
