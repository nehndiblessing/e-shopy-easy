import { Link } from "react-router-dom"

export default function Confirmation() {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Thank You!</h1>
      <p>Your order has been placed successfully.</p>
      <p>We'll send you updates as your items are prepared and shipped.</p>

      <Link to="/products">
        <button style={{ marginTop: "1rem", padding: "0.5rem 1rem" }}>
          Continue Shopping
        </button>
      </Link>
    </div>
  )
}
