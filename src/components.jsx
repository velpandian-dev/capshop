import { Link } from 'react-router-dom'

export function Status({ loading, error }) {
  if (loading) return <p className="msg">Loading…</p>
  if (error) return <p className="msg">Could not load: {error}</p>
  return null
}

export function Grid({ items }) {
  if (!items.length) return <p className="msg">Nothing here yet.</p>
  return (
    <div className="grid">
      {items.map((p) => (
        <Link key={p.id} to={`/product/${p.id}`} className="card">
          <img src={p.thumbnail} alt={p.title} loading="lazy" />
          <span>{p.title}</span>
          <b>${p.price}</b>
        </Link>
      ))}
    </div>
  )
}
