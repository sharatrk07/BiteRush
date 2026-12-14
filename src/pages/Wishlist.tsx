import { Link } from 'react-router-dom'
import { Empty } from '../components/Bits'
import { DishCard } from '../components/DishCard'
import { findDish, type Dish } from '../data/menu'
import { addToCart } from '../lib/cart'
import { wishlistStore } from '../lib/prefs'
import { cartOpen } from '../lib/ui'

export default function Wishlist() {
  const dishes = wishlistStore.use().map(findDish).filter((d): d is Dish => !!d)
  return (
    <>
      <h1 className="page">Your wishlist</h1>
      {dishes.length === 0 ? (
        <Empty icon="♡" title="Nothing saved yet"><p>Tap the heart on a dish to keep it here.</p><Link className="btn" to="/menu">Browse the menu</Link></Empty>
      ) : (
        <>
          <button className="btn" onClick={() => { dishes.forEach((d) => addToCart(d.id)); cartOpen.set(true) }}>Add all to cart</button>
          <div className="grid">{dishes.map((d) => <DishCard key={d.id} dish={d} />)}</div>
        </>
      )}
    </>
  )
}
