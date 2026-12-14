import { useNavigate } from 'react-router-dom'
import { cartStore } from '../lib/cart'
import { cartOpen } from '../lib/ui'
import { Empty } from './Bits'
import { CartLines } from './CartLines'
import { Modal } from './Modal'
import { Coupon, Totals } from './Totals'

export function CartDrawer() {
  return cartOpen.use() ? <Drawer /> : null
}

function Drawer() {
  const lines = cartStore.use()
  const navigate = useNavigate()
  const go = (path: string) => {
    cartOpen.set(false)
    navigate(path)
  }
  return (
    <Modal label="Your cart" className="drawer" onClose={() => cartOpen.set(false)}>
      <h2>Your cart</h2>
      {lines.length === 0 ? (
        <Empty icon="🛒" title="Your cart is empty"><button className="btn" onClick={() => go('/menu')}>Browse the menu</button></Empty>
      ) : (
        <>
          <CartLines />
          <Coupon />
          <Totals />
          <button className="btn wide" onClick={() => go('/checkout')}>Checkout →</button>
        </>
      )}
    </Modal>
  )
}
