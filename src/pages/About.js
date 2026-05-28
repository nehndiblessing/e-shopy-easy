export default function About() {
  return (
    <main className="page-shell">
      <section className="split-page">
        <div>
          <p className="eyebrow">About E-Shop Easy</p>
          <h1>Built for shoppers who value clarity, quality, and trust.</h1>
          <p>
            E-Shop Easy brings together practical products for modern homes,
            workspaces, travel, wellness, and personal style. Our goal is to
            keep shopping simple: clear product information, fair pricing, and a
            smooth cart-to-checkout experience.
          </p>
          <p>
            Every item in the store is presented with a clean visual style so
            customers can compare products quickly and make confident choices.
          </p>
        </div>

        <img
          className="feature-image"
          src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=900&q=80"
          alt="Customer shopping lifestyle products"
        />
      </section>

      <section className="value-grid">
        <div>
          <h2>Careful selection</h2>
          <p>Products are chosen around usefulness, design, and everyday value.</p>
        </div>
        <div>
          <h2>Clean experience</h2>
          <p>The interface stays calm, readable, and easy to use on any screen.</p>
        </div>
        <div>
          <h2>Customer focus</h2>
          <p>We keep product details direct so buying decisions feel simple.</p>
        </div>
      </section>
    </main>
  )
}
