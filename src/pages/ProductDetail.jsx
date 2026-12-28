import { useParams } from 'react-router-dom'
import { api } from '../api'
import { useFetch } from '../useFetch'
import { useStore } from '../store'
import { Status } from '../components'

export default function ProductDetail() {
  const { id } = useParams()
  const { data: p, loading, error } = useFetch(() => api.product(id), [id])
  const { addToCart, toggleFavorite, favorites } = useStore()
  if (!p) return <Status loading={loading} error={error} />
  const liked = favorites.some((i) => i.id === p.id)
  return (
    <>
      <img className="hero" src={p.thumbnail} alt={p.title} />
      <h2>{p.title}</h2>
      <p><b>${p.price}</b> · ⭐ {p.rating}</p>
      <p>{p.description}</p>
      <button onClick={() => addToCart(p)}>Add to cart</button>{' '}
      <button onClick={() => toggleFavorite(p)}>{liked ? '♥ Saved' : '♡ Save'}</button>
    </>
  )
}
