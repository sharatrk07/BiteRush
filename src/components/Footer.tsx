import { Link } from 'react-router-dom'
import { SHOP } from '../data/shop'

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div><b>{SHOP.name}</b><br />{SHOP.area}<br />{SHOP.hours}</div>
        <div><b>Contact</b><br /><a href={SHOP.phoneLink}>{SHOP.phone}</a><br /><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></div>
        <div><b>Demo project</b><br />No real orders or payments<br /><Link to="/admin">Admin demo</Link> · <Link to="/about">Photo credits</Link></div>
      </div>
    </footer>
  )
}
