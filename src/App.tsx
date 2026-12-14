import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { Empty } from './components/Bits'
import { CartDrawer } from './components/CartDrawer'
import { DishDialog } from './components/DishDialog'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { themeStore } from './lib/prefs'
import About from './pages/About'
import Admin from './pages/Admin'
import Book from './pages/Book'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Orders from './pages/Orders'
import Wishlist from './pages/Wishlist'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0) // braces matter: newer browsers return a value here
  }, [pathname])
  return null
}

export default function App() {
  const theme = themeStore.use()
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<Orders />} />
          <Route path="/book" element={<Book />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Empty icon="🍽️" title="Page not found"><Link className="btn" to="/">Back home</Link></Empty>} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <DishDialog />
    </BrowserRouter>
  )
}
