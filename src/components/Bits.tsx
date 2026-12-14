import { toggleWish, wishlistStore } from '../lib/prefs'
import type { Dish } from '../data/menu'

export function Heart({ dish }: { dish: Dish }) {
  const saved = wishlistStore.use().includes(dish.id)
  return (
    <button className={`heart${saved ? ' on' : ''}`} aria-pressed={saved} aria-label={saved ? `Remove ${dish.name} from wishlist` : `Add ${dish.name} to wishlist`} onClick={() => toggleWish(dish.id)}>
      {saved ? '♥' : '♡'}
    </button>
  )
}

export function Diet({ veg }: { veg: boolean }) {
  return <span className={`diet${veg ? '' : ' nonveg'}`} role="img" aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'} title={veg ? 'Vegetarian' : 'Non-vegetarian'} />
}

export function Photo({ dish, className = '' }: { dish: Dish; className?: string }) {
  return <img className={className} src={`/photos/${dish.id}.jpg`} alt={dish.name} loading="lazy" />
}

export function Stepper({ qty, label, onChange }: { qty: number; label: string; onChange: (qty: number) => void }) {
  return (
    <span className="stepper" role="group" aria-label={`Quantity of ${label}`}>
      <button onClick={() => onChange(qty - 1)} aria-label={`Remove one ${label}`}>−</button>
      <b aria-live="polite">{qty}</b>
      <button onClick={() => onChange(qty + 1)} aria-label={`Add one ${label}`}>+</button>
    </span>
  )
}

export function Empty({ icon, title, children }: { icon: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="empty">
      <span aria-hidden>{icon}</span>
      <h2>{title}</h2>
      {children}
    </div>
  )
}
