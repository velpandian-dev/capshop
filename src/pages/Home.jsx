import { Link } from 'react-router-dom'
import { api } from '../api'
import { useFetch } from '../useFetch'
import { Grid, Status } from '../components'

export default function Home() {
  const { data, loading, error } = useFetch(() => api.products(0, 6), [])
  return (
    <>
      <h2>Featured</h2>
      <Status loading={loading} error={error} />
      {data && <Grid items={data.products} />}
      <Link className="btn" to="/products">See all products</Link>
    </>
  )
}
