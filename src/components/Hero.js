import { Link } from "react-router-dom"

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">E-Shop Easy</p>
        <h1>Smart shopping for refined everyday essentials</h1>
        <p>
          Discover quality products across tech, lifestyle, fitness, and home
          with a clean store built to feel simple and trustworthy.
        </p>
        <Link to="/products">
          <button className="hero-button">Shop Now</button>
        </Link>
      </div>
    </section>
  )
}
