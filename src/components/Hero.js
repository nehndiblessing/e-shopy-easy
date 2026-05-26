import { Link } from "react-router-dom"

export default function Hero() {
  return (
    <div style={{
      background: "linear-gradient(to right, #007bff, #00c6ff)",
      color: "white",
      padding: "4rem",
      textAlign: "center"
    }}>
      <h1>Welcome to Our Store</h1>
      <p>Find the best products at unbeatable prices.</p>
      <Link to="/products">
        <button style={{
          marginTop: "1rem",
          padding: "0.75rem 1.5rem",
          fontSize: "1rem",
          backgroundColor: "white",
          color: "#007bff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer"
        }}>
          Shop Now
        </button>
      </Link>
    </div>
  )
}
