import { useStore } from '../store'

export default function Cart() {
  const { cart, changeQty } = useStore()
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  return (
    <>
      <h2>Cart</h2>
      {!cart.length && <p className="msg">Your cart is empty.</p>}
      {cart.map((i) => (
        <div key={i.id} className="row item">
          <img src={i.thumbnail} alt="" width="48" />
          <span className="grow">{i.title}</span>
          <button onClick={() => changeQty(i.id, -1)}>−</button>
          <span>{i.qty}</span>
          <button onClick={() => changeQty(i.id, 1)}>+</button>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
    </>
  )
}
