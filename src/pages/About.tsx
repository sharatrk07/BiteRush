import credits from '../data/credits.json'
import { findDish } from '../data/menu'
import { SHOP } from '../data/shop'

export default function About() {
  return (
    <>
      <h1 className="page">About {SHOP.name}</h1>
      <div className="split">
        <section className="panel prose">
          <p>{SHOP.name} is a small fast food kitchen concept in {SHOP.area}: freshly made pizza, burgers, pasta and sides, delivered in about 45 minutes or served at your table.</p>
          <p>This is a portfolio project. The menu, orders, payments and bookings are for demonstration, and your data stays in your own browser.</p>
        </section>
        <section className="panel">
          <h2>Contact</h2>
          <p>📍 {SHOP.area}</p>
          <p>📞 <a href={SHOP.phoneLink}>{SHOP.phone}</a></p>
          <p>✉️ <a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></p>
          <p>🕙 {SHOP.hours}</p>
          <iframe className="map" title={`Map of ${SHOP.area}`} loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=77.630%2C12.875%2C77.665%2C12.900&layer=mapnik" />
        </section>
      </div>
      <section className="panel">
        <h2>Photo credits</h2>
        <p className="muted small">Photos come from Wikimedia Commons under the licences shown. They were resized and are cropped by the page.</p>
        <ul className="credits">
          {credits.map((c) => <li key={c.id}><a href={c.page} target="_blank" rel="noopener noreferrer">{findDish(c.id)?.name}</a> · {c.author} · {c.license}</li>)}
        </ul>
      </section>
    </>
  )
}
