import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { useNavigate } from "react-router-dom"

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext)
  const navigate = useNavigate()

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const handlePlaceOrder = () => {
    clearCart()
    navigate("/confirmation")
  }

  return (
    <div>
      <h1>Checkout</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <h2>Order Summary</h2>
          {cart.map((item, index) => (
            <div key={index} style={{ marginBottom: "1rem" }}>
              <h3>{item.name}</h3>
              <p>${item.price}</p>
            </div>
          ))}
          <h2>Total: ${total}</h2>
          <button onClick={handlePlaceOrder}>Place Order</button>
        </>
      )}
    </div>
  )
}
