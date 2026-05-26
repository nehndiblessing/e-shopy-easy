import { useState, useContext } from "react"
import { Link } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import logo from "../assets/logo.png"

export default function Navbar() {
  const { cart } = useContext(CartContext)
  const [open, setOpen] = useState(false)

  return (
    <nav>
      <div style={{ display: "flex", alignItems: "center" }}>
        <img src={logo} alt="Store Logo" style={{ height: "40px", marginRight: "1rem" }} />
        <Link to="/" style={{ color: "white", fontWeight: "bold", fontSize: "1.2rem" }}>
          E-Shop Easy
        </Link>
      </div>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="menu-toggle"
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        Menu
      </button>

      <div className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
        <Link to="/checkout">Checkout</Link>
      </div>
    </nav>
  )
}
