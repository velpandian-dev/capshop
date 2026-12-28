import { Link } from 'react-router-dom'
import { api } from '../api'
import { useFetch } from '../useFetch'
import { Status } from '../components'

export default function Categories() {
  const { data, loading, error } = useFetch(api.categories, [])
  return (
    <>
      <h2>Categories</h2>
      <Status loading={loading} error={error} />
      {data?.map((c) => (
        <Link key={c.slug} className="item" to={`/products?category=${c.slug}`}>{c.name}</Link>
      ))}
    </>
  )
}
