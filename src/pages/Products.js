import ProductCard from "../components/ProductCard"
import products from "../data/products"

export default function Products() {
  return (
    <div className="page-shell">
      <section className="page-header">
        <p className="eyebrow">Curated essentials</p>
        <h1>Products selected for modern everyday living</h1>
        <p>
          Explore reliable electronics, lifestyle accessories, home goods, and
          personal essentials with a clean shopping experience.
        </p>
      </section>

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard
            key={p.name}
            name={p.name}
            price={p.price}
            description={p.description}
            image={p.image}
          />
        ))}
      </div>
    </div>
  )
}
