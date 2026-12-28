import { Capacitor } from '@capacitor/core'
import { useStore } from '../store'

export default function Settings() {
  const { dark, toggleDark, reset } = useStore()
  return (
    <>
      <h2>Settings</h2>
      <label className="item">
        <input type="checkbox" checked={dark} onChange={toggleDark} /> Dark mode
      </label>
      <p>Running on: {Capacitor.getPlatform()}</p>
      <button onClick={reset}>Clear all app data</button>
    </>
  )
}
