import { useEffect } from 'react'
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { App as CapApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { useStore } from './store'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Categories from './pages/Categories'
import Search from './pages/Search'
import Cart from './pages/Cart'
import Favorites from './pages/Favorites'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

export default function App() {
  const { cart } = useStore()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Android hardware back button: go back, or exit from Home
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return
    const listener = CapApp.addListener('backButton', () => {
      if (pathname === '/') CapApp.exitApp()
      else navigate(-1)
    })
    return () => { listener.then((l) => l.remove()) }
  }, [pathname, navigate])

  const count = cart.reduce((n, i) => n + i.qty, 0)

  return (
    <>
      <header>
        <strong>CapShop</strong>
        <span>
          <NavLink to="/favorites">♥</NavLink>
          <NavLink to="/profile">👤</NavLink>
          <NavLink to="/settings">⚙️</NavLink>
        </span>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/search" element={<Search />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
      </nav>
    </>
  )
}
