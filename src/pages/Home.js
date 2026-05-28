import Hero from "../components/Hero"
import ProductCard from "../components/ProductCard"
import products from "../data/products"

export default function Home() {
  const featured = products.slice(3, 7)

  return (
    <div>
      <Hero />
      <section className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Featured collection</p>
          <h2>New arrivals worth adding to your cart</h2>
        </div>
        <div className="product-grid featured-grid">
          {featured.map((item, index) => (
            <ProductCard
              key={index}
              name={item.name}
              price={item.price}
              description={item.description}
              image={item.image}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
