export default function Footer() {
  return (
    <footer style={{
      backgroundColor: "#222",
      color: "white",
      textAlign: "center",
      padding: "1rem",
      marginTop: "2rem"
    }}>
      <p>&copy; {new Date().getFullYear()} My Store. All rights reserved.</p>
      <div style={{ marginTop: "0.5rem" }}>
        <a href="/about" style={{ color: "white", margin: "0 0.5rem" }}>About</a>
        <a href="/contact" style={{ color: "white", margin: "0 0.5rem" }}>Contact</a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 0.5rem" }}>Twitter</a>
        <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 0.5rem" }}>Facebook</a>
      </div>
    </footer>
  )
}
