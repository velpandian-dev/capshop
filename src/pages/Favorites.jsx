import { useStore } from '../store'
import { Grid } from '../components'

export default function Favorites() {
  const { favorites } = useStore()
  return (
    <>
      <h2>Favorites</h2>
      <Grid items={favorites} />
    </>
  )
}
