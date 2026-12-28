import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { api } from '../api'
import { useFetch } from '../useFetch'
import { Grid, Status } from '../components'

export default function Products() {
  const [params] = useSearchParams()
  const category = params.get('category')
  const [page, setPage] = useState(0)
  const { data, loading, error } = useFetch(
    () => (category ? api.byCategory(category) : api.products(page * 12)),
    [category, page],
  )
  return (
    <>
      <h2>{category || 'All products'}</h2>
      <Status loading={loading} error={error} />
      {data && <Grid items={data.products} />}
      {data && !category && (
        <div className="row">
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page + 1}</span>
          <button disabled={(page + 1) * 12 >= data.total} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </>
  )
}
