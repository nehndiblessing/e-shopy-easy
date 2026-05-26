import Hero from "../components/Hero"
import ProductCard from "../components/ProductCard"

export default function Home() {
  const featured = [
    { name: "Smartwatch", price: 299, description: "Track fitness and notifications" },
    { name: "Gaming Console", price: 499, description: "Next-gen gaming experience" },
    { name: "Wireless Speaker", price: 149, description: "Portable and powerful sound" }
  ]

  return (
    <div>
      <Hero />
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Featured Products</h2>
        <div style={{ display: "flex", justifyContent: "center", flexWrap:"wrap" }}>
          {featured.map((item, index) => (
            <ProductCard
              key={index}
              name={item.name}
              price={item.price}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
