import { cartStore, changeQty, addToCart, lineKey } from '../lib/cart'
import { dishOpen } from '../lib/ui'
import { extrasFor, sizesFor, type Dish } from '../data/menu'
import { Diet, Heart, Photo, Stepper } from './Bits'

export function DishCard({ dish }: { dish: Dish }) {
  const plain = { dishId: dish.id, size: 'regular', extras: [] }
  const qty = cartStore.use().find((l) => lineKey(l) === lineKey(plain))?.qty ?? 0
  const customisable = sizesFor(dish).length > 0 || extrasFor(dish).length > 0

  return (
    <article className="card">
      <div className="photo">
        <button className="photobtn" onClick={() => dishOpen.set(dish.id)} aria-label={`Details of ${dish.name}`}><Photo dish={dish} /></button>
        {dish.tag && <span className="tag">{dish.tag}</span>}
        <Heart dish={dish} />
      </div>
      <div className="card-body">
        <h3><Diet veg={dish.veg} />{dish.name}</h3>
        <p>{dish.desc}</p>
        {customisable && <button className="link" onClick={() => dishOpen.set(dish.id)}>Customise</button>}
        <div className="card-foot">
          <span className="price">₹{dish.price}</span>
          {qty ? <Stepper qty={qty} label={dish.name} onChange={(n) => changeQty(lineKey(plain), n)} /> : <button className="add" onClick={() => addToCart(dish.id)}>ADD +</button>}
        </div>
      </div>
    </article>
  )
}
