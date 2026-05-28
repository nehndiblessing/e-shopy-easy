import { useContext } from "react"
import { CartContext } from "../context/CartContext"

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div>
      <h1>Your Cart </h1>
      <button onClick={clearCart}>Clear Cart</button>
      {cart.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              {item.image && <img src={item.image} alt={item.name} />}
              <div>
                <h2>{item.name}</h2>
                <p>{item.description}</p>
                <p><strong>${item.price}</strong></p>
                <button onClick={() => removeFromCart(index)}>Remove</button>
              </div>
            </div>
          ))}
          <h2>Total: ${total}</h2>
        </>
      )}
    </div>
  )
}
