import { useState, useContext } from "react"
import { CartContext } from "../context/CartContext"

export default function ProductCard({ name, price, description }) {
  const [added, setAdded] = useState(false)
  const { addToCart } = useContext(CartContext)

  const handleAdd = () => {
    addToCart({ name, price, description })
    setAdded(true)
  }

  return (
    <div className="product-card">
      <h2>{name}</h2>
      <p>{description}</p>
      <p><strong>${price}</strong></p>
      <button onClick={handleAdd}>
        {added ? "Added to cart " : "Add to cart"}
      </button>
    </div>
  )
}
