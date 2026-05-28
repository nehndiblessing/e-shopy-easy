import { useState, useContext } from "react"
import { CartContext } from "../context/CartContext"

export default function ProductCard({ name, price, description, image }) {
  const [added, setAdded] = useState(false)
  const { addToCart } = useContext(CartContext)

  const handleAdd = () => {
    addToCart({ name, price, description, image })
    setAdded(true)
  }

  return (
    <div className="product-card">
      <img className="product-image" src={image} alt={name} loading="lazy" />
      <div className="product-card-body">
        <h2>{name}</h2>
        <p>{description}</p>
        <div className="product-card-footer">
          <strong>${price}</strong>
          <button onClick={handleAdd}>
            {added ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  )
}
