import { cartStore, changeQty, lineKey, lineNote, unitPrice } from '../lib/cart'
import { findDish } from '../data/menu'
import { Photo, Stepper } from './Bits'

export function CartLines() {
  return (
    <ul className="lines">
      {cartStore.use().map((line) => {
        const dish = findDish(line.dishId)!
        const key = lineKey(line)
        return (
          <li key={key}>
            <Photo dish={dish} />
            <div className="grow">
              <b>{dish.name}</b>
              <span className="muted small">{[lineNote(line), `₹${unitPrice(line)}`].filter(Boolean).join(' · ')}</span>
            </div>
            <Stepper qty={line.qty} label={dish.name} onChange={(n) => changeQty(key, n)} />
          </li>
        )
      })}
    </ul>
  )
}
