import { useState } from 'react'
import { addToCart, unitPrice } from '../lib/cart'
import { cartOpen, dishOpen } from '../lib/ui'
import { extrasFor, findDish, sizesFor, type Dish } from '../data/menu'
import { Diet, Heart, Photo, Stepper } from './Bits'
import { Modal } from './Modal'

export function DishDialog() {
  const id = dishOpen.use()
  const dish = id ? findDish(id) : undefined
  return dish ? <Details key={dish.id} dish={dish} /> : null
}

function Details({ dish }: { dish: Dish }) {
  const [size, setSize] = useState('regular')
  const [extras, setExtras] = useState<string[]>([])
  const [qty, setQty] = useState(1)
  const price = unitPrice({ dishId: dish.id, size, extras }) * qty
  const close = () => dishOpen.set(null)

  return (
    <Modal label={dish.name} className="sheet" onClose={close}>
      <div className="photo big"><Photo dish={dish} /><Heart dish={dish} /></div>
      <h2><Diet veg={dish.veg} />{dish.name}</h2>
      <p className="muted">{dish.desc}</p>
      {sizesFor(dish).length > 0 && (
        <fieldset>
          <legend>Size</legend>
          {sizesFor(dish).map((o) => (
            <label className="choice" key={o.id}>
              <input type="radio" name="size" checked={size === o.id} onChange={() => setSize(o.id)} /> {o.label} <span>{o.price ? `+ ₹${o.price}` : ''}</span>
            </label>
          ))}
        </fieldset>
      )}
      {extrasFor(dish).length > 0 && (
        <fieldset>
          <legend>Extras</legend>
          {extrasFor(dish).map((o) => (
            <label className="choice" key={o.id}>
              <input type="checkbox" checked={extras.includes(o.id)} onChange={(e) => setExtras(e.target.checked ? [...extras, o.id] : extras.filter((x) => x !== o.id))} /> {o.label} <span>+ ₹{o.price}</span>
            </label>
          ))}
        </fieldset>
      )}
      <div className="row">
        <Stepper qty={qty} label={dish.name} onChange={(n) => setQty(Math.max(1, Math.min(20, n)))} />
        <button className="btn grow" onClick={() => { addToCart(dish.id, size, extras, qty); close(); cartOpen.set(true) }}>Add to cart · ₹{price}</button>
      </div>
    </Modal>
  )
}
