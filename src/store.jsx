import { createContext, useContext, useEffect, useState } from 'react'
import { Preferences } from '@capacitor/preferences'

const Store = createContext(null)
export const useStore = () => useContext(Store)

const initial = { cart: [], favorites: [], token: null, dark: false }

export function StoreProvider({ children }) {
  const [state, setState] = useState(initial)
  const [ready, setReady] = useState(false)

  // Preferences = native storage on Android, localStorage on web
  useEffect(() => {
    Preferences.get({ key: 'capshop' })
      .then(({ value }) => value && setState({ ...initial, ...JSON.parse(value) }))
      .finally(() => setReady(true))
  }, [])

  useEffect(() => {
    if (ready) Preferences.set({ key: 'capshop', value: JSON.stringify(state) })
    document.body.classList.toggle('dark', state.dark)
  }, [state, ready])

  const actions = {
    addToCart: (p) =>
      setState((s) => {
        const found = s.cart.some((i) => i.id === p.id)
        const item = { id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, qty: 1 }
        return {
          ...s,
          cart: found ? s.cart.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)) : [...s.cart, item],
        }
      }),
    changeQty: (id, by) =>
      setState((s) => ({
        ...s,
        cart: s.cart.map((i) => (i.id === id ? { ...i, qty: i.qty + by } : i)).filter((i) => i.qty > 0),
      })),
    toggleFavorite: (p) =>
      setState((s) => ({
        ...s,
        favorites: s.favorites.some((i) => i.id === p.id)
          ? s.favorites.filter((i) => i.id !== p.id)
          : [...s.favorites, { id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail }],
      })),
    setToken: (token) => setState((s) => ({ ...s, token })),
    toggleDark: () => setState((s) => ({ ...s, dark: !s.dark })),
    reset: () => setState(initial),
  }

  if (!ready) return <p className="msg">Loading…</p>
  return <Store.Provider value={{ ...state, ...actions }}>{children}</Store.Provider>
}
