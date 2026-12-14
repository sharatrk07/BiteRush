import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DishCard } from '../components/DishCard'
import { Photo } from '../components/Bits'
import { CATEGORIES, findDish, MENU, type Category } from '../data/menu'
import { COUPONS, couponStore } from '../lib/cart'
import { SHOP } from '../data/shop'

export default function Home() {
  const [category, setCategory] = useState<Category | 'all'>('all')
  const popular = MENU.filter((d) => category === 'all' || d.category === category).sort((a, b) => b.popularity - a.popularity).slice(0, 4)
  const applied = couponStore.use()

  return (
    <>
      <section className="hero">
        <div>
          <span className="chip">⚡ Hot in 45 minutes</span>
          <h1>Big cravings,<br /><em>delivered fast.</em></h1>
          <p>Pizza, burgers, pasta and crispy fries made fresh in {SHOP.area}. Order online or book a table in seconds.</p>
          <div className="row">
            <Link className="btn" to="/menu">Explore the menu →</Link>
            <Link className="btn ghost" to="/book">Book a table</Link>
          </div>
          <ul className="stats">
            <li><b>{MENU.length}</b>dishes</li>
            <li><b>45 min</b>delivery</li>
            <li><b>10–10</b>open daily</li>
          </ul>
        </div>
        <div className="stage">
          <Photo dish={findDish('classic-burger')!} />
          <span className="float one">🔥 Bestseller · ₹{findDish('classic-burger')!.price}</span>
          <span className="float two">🛵 Track your order live</span>
        </div>
      </section>

      <div className="section-head">
        <h2>Popular right now</h2>
        <div className="chips">
          <button className={`chip${category === 'all' ? ' on' : ''}`} onClick={() => setCategory('all')}>All</button>
          {CATEGORIES.map((c) => <button key={c.id} className={`chip${category === c.id ? ' on' : ''}`} onClick={() => setCategory(c.id)}>{c.icon} {c.label}</button>)}
        </div>
      </div>
      <div className="grid four">{popular.map((d) => <DishCard key={d.id} dish={d} />)}</div>

      <div className="section-head"><h2>Today’s offers</h2></div>
      <div className="offers">
        {Object.entries(COUPONS).map(([code, c]) => (
          <div className="offer" key={code}>
            <div><b>{code}</b><p>{c.label}</p></div>
            <button className="btn ghost" onClick={() => couponStore.set(code)}>{applied === code ? 'Applied ✓' : 'Apply'}</button>
          </div>
        ))}
      </div>
    </>
  )
}
