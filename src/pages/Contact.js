export default function Contact() {
  return (
    <main className="page-shell">
      <section className="contact-panel">
        <div>
          <p className="eyebrow">Contact us</p>
          <h1>Need help choosing a product?</h1>
          <p>
            Send us a message for product questions, order support, delivery
            information, or help with your cart. We usually respond within one
            business day.
          </p>

          <div className="contact-details">
            <p><strong>Email:</strong> support@eshopeasy.com</p>
            <p><strong>Phone:</strong> +1 555 018 4422</p>
            <p><strong>Hours:</strong> Monday to Friday, 9:00 AM - 6:00 PM</p>
          </div>
        </div>

        <form className="contact-form">
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea rows="5" placeholder="How can we help?" />
          </label>
          <button type="button">Send Message</button>
        </form>
      </section>
    </main>
  )
}
