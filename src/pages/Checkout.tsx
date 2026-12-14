import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Empty } from '../components/Bits'
import { CartLines } from '../components/CartLines'
import { Field } from '../components/Field'
import { Coupon, Totals } from '../components/Totals'
import { cartStore, couponStore, totals } from '../lib/cart'
import { checkAddress, orderStore, placeOrder, type Address, type Payment } from '../lib/orders'
import type { Errors } from '../lib/validate'

export default function Checkout() {
  const lines = cartStore.use()
  const coupon = couponStore.use()
  const last = orderStore.use()[0]?.address
  const [address, setAddress] = useState<Address>(last ?? { name: '', phone: '', street: '', pincode: '' })
  const [payment, setPayment] = useState<Payment>('UPI')
  const [errors, setErrors] = useState<Errors>({})
  const navigate = useNavigate()
  const { total } = totals(lines, coupon)

  if (!lines.length) return <Empty icon="🛒" title="Your cart is empty"><Link className="btn" to="/menu">Browse the menu</Link></Empty>

  const input = (key: keyof Address, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input className="inp" value={address[key]} onChange={(e) => setAddress({ ...address, [key]: e.target.value })} {...props} />
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = checkAddress(address)
    setErrors(found)
    if (Object.keys(found).length) return
    const order = placeOrder(lines, total, address, payment)
    cartStore.set([])
    couponStore.set('')
    navigate(`/orders/${order.id}`)
  }

  return (
    <>
      <h1 className="page">Checkout</h1>
      <div className="split">
        <form className="panel" onSubmit={submit} noValidate>
          <h2>Delivery address</h2>
          <Field label="Name" error={errors.name}>{input('name', { autoComplete: 'name' })}</Field>
          <Field label="Mobile number" error={errors.phone}>{input('phone', { autoComplete: 'tel', inputMode: 'tel' })}</Field>
          <Field label="House and street" error={errors.street}>{input('street', { autoComplete: 'street-address' })}</Field>
          <Field label="PIN code" error={errors.pincode}>{input('pincode', { autoComplete: 'postal-code', inputMode: 'numeric', maxLength: 6 })}</Field>
          <h2>Payment</h2>
          <div className="chips" role="group" aria-label="Payment method">
            {(['UPI', 'Card', 'Cash'] as const).map((p) => <button type="button" key={p} className={`chip${payment === p ? ' on' : ''}`} aria-pressed={payment === p} onClick={() => setPayment(p)}>{p}</button>)}
          </div>
          <p className="note">Demo only. No money is taken and no card or UPI details are asked for.</p>
          <button className="btn wide">Place demo order · ₹{total}</button>
        </form>
        <aside className="panel">
          <h2>Your order</h2>
          <CartLines />
          <Coupon />
          <Totals />
        </aside>
      </div>
    </>
  )
}
