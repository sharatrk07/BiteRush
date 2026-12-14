import { useState } from 'react'
import { cartStore, COUPONS, couponStore, FREE_DELIVERY_FROM, totals } from '../lib/cart'

export function Coupon() {
  const code = couponStore.use()
  const lines = cartStore.use()
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const { subtotal } = totals(lines)

  if (code && COUPONS[code]) {
    const short = COUPONS[code].min - subtotal
    return (
      <p className="applied">
        🏷️ <b>{code}</b> {short > 0 ? `needs ₹${short} more` : 'applied'}
        <button className="link" onClick={() => couponStore.set('')}>Remove</button>
      </p>
    )
  }
  return (
    <form className="coupon" onSubmit={(e) => {
      e.preventDefault()
      const next = text.trim().toUpperCase()
      if (!COUPONS[next]) return setError('That code is not valid')
      setError('')
      couponStore.set(next)
    }}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Coupon code (try BITE50)" aria-label="Coupon code" />
      <button className="btn ghost">Apply</button>
      {error && <span className="msg" role="alert">{error}</span>}
    </form>
  )
}

export function Totals() {
  const t = totals(cartStore.use(), couponStore.use())
  return (
    <dl className="totals">
      <div><dt>Subtotal</dt><dd>₹{t.subtotal}</dd></div>
      {t.discount > 0 && <div className="good"><dt>Discount</dt><dd>−₹{t.discount}</dd></div>}
      <div><dt>GST 5%</dt><dd>₹{t.gst}</dd></div>
      <div><dt>Delivery</dt><dd>{t.delivery ? `₹${t.delivery}` : 'Free'}</dd></div>
      <div className="grand"><dt>Total</dt><dd>₹{t.total}</dd></div>
      {t.delivery > 0 && <p className="muted small">Add ₹{FREE_DELIVERY_FROM - t.subtotal} more for free delivery.</p>}
    </dl>
  )
}
