import ProductCard from "../components/ProductCard"

export default function Products() {
  const products = [
    { name: "Laptop", price: 999, description: "High performance laptop" },
    { name: "Phone", price: 699, description: "Latest smartphone" },
    { name: "Headphones", price: 199, description: "Noise-cancelling headphones" }
  ]

  return (
    <div>
      <h1>Our Products</h1>
      {products.map((p, index) => (
        <ProductCard
          key={index}
          name={p.name}
          price={p.price}
          description={p.description}
        />
      ))}
    </div>
  )
}
