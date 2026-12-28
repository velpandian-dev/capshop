import { useState } from 'react'
import { api } from '../api'
import { useFetch } from '../useFetch'
import { Grid, Status } from '../components'

export default function Search() {
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')
  const { data, loading, error } = useFetch(
    () => (query ? api.search(query) : Promise.resolve(null)),
    [query],
  )
  const submit = (e) => {
    e.preventDefault()
    setQuery(text.trim())
  }
  return (
    <>
      <h2>Search</h2>
      <form onSubmit={submit}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Try: phone" />
        <button>Search</button>
      </form>
      <Status loading={loading} error={error} />
      {data && <Grid items={data.products} />}
    </>
  )
}
