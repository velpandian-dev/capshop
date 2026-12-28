// Free API, no key: https://dummyjson.com/docs
const BASE = 'https://dummyjson.com'

async function request(path, options) {
  const res = await fetch(BASE + path, options)
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || `Error ${res.status}`)
  return data
}

export const api = {
  products: (skip = 0, limit = 12) => request(`/products?limit=${limit}&skip=${skip}`),
  product: (id) => request(`/products/${id}`),
  categories: () => request('/products/categories'),
  byCategory: (slug) => request(`/products/category/${slug}`),
  search: (q) => request(`/products/search?q=${encodeURIComponent(q)}`),
  login: (username, password) =>
    request('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    }),
  me: (token) => request('/auth/me', { headers: { Authorization: `Bearer ${token}` } }),
}
