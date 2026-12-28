import { Link } from 'react-router-dom'
import { api } from '../api'
import { useFetch } from '../useFetch'
import { useStore } from '../store'
import { Status } from '../components'

export default function Profile() {
  const { token, setToken } = useStore()
  const { data: user, loading, error } = useFetch(
    () => (token ? api.me(token) : Promise.resolve(null)),
    [token],
  )
  if (!token) return <Link className="btn" to="/login">Login to see your profile</Link>
  return (
    <>
      <h2>Profile</h2>
      <Status loading={loading} error={error} />
      {user && (
        <>
          <img src={user.image} alt="" width="96" />
          <p><b>{user.firstName} {user.lastName}</b></p>
          <p>{user.email}</p>
        </>
      )}
      <button onClick={() => setToken(null)}>Logout</button>
    </>
  )
}
