import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { cartStore } from '../lib/cart'
import { themeStore, wishlistStore } from '../lib/prefs'
import { cartOpen } from '../lib/ui'

export function Header() {
  const count = cartStore.use().reduce((sum, l) => sum + l.qty, 0)
  const wished = wishlistStore.use().length
  const theme = themeStore.use()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  return (
    <header className="top">
      <div className="wrap bar">
        <Link to="/" className="logo"><i aria-hidden>🍔</i>Bite<b>Rush</b></Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/book">Book a table</NavLink>
          <NavLink to="/orders">Track order</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <form role="search" className="search" onSubmit={(e) => { e.preventDefault(); navigate(`/menu?q=${encodeURIComponent(query.trim())}`) }}>
          <span aria-hidden>🔍</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search dishes" aria-label="Search dishes" />
        </form>
        <button className="ic" onClick={() => themeStore.set(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? '🌙' : '☀️'}</button>
        <Link className="ic" to="/wishlist" aria-label={`Wishlist, ${wished} dishes`}>♡{wished > 0 && <em>{wished}</em>}</Link>
        <button className="ic" onClick={() => cartOpen.set(true)} aria-label={`Cart, ${count} items`}>🛒{count > 0 && <em>{count}</em>}</button>
      </div>
    </header>
  )
}
