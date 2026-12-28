import { useEffect, useState } from 'react'

export function useFetch(fn, deps) {
  const [state, setState] = useState({ loading: true })
  useEffect(() => {
    let alive = true // ignore responses that arrive after the page changed
    setState({ loading: true })
    fn()
      .then((data) => alive && setState({ data }))
      .catch((e) => alive && setState({ error: e.message }))
    return () => { alive = false }
  }, deps)
  return state
}
