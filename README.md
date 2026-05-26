# E‑Shop Easy 

A responsive React e‑commerce demo project with cart, checkout, and confirmation flow.  
Built as part of Web Tech practice projects.

---

##  Features
- Multi‑page routing with React Router
- Product listing with reusable `ProductCard` component
- Add to Cart functionality with persistent storage (`localStorage`)
- Dynamic cart badge in navigation bar
- Checkout page with order summary and total
- Confirmation page with thank‑you message
- Responsive navigation bar with hamburger menu
- Hero section + Featured products on homepage
- Footer with links and social media
- Custom favicon and branding logo

---

## Tech Stack
- **React 18**
- **React Router v6**
- **CSS (global + responsive media queries)**
- **LocalStorage API** for cart persistence

---

##  Project Structure
src/
├── components/
│    ├── Hero.jsx
│    ├── Navbar.jsx
│    ├── Footer.jsx
│    └── ProductCard.jsx
├── context/
│    └── CartContext.jsx
├── pages/
│    ├── Home.jsx
│    ├── Products.jsx
│    ├── Cart.jsx
│    ├── Checkout.jsx
│    ├── Confirmation.jsx
│    ├── About.jsx
│    └── Contact.jsx
├── assets/
│    └── logo.png
├── index.css
├── main.jsx
└── App.jsx

Code

---

##  Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/e-shop-easy.git
cd e-shop-easy
2. Install dependencies
bash
npm install
3. Run locally
bash
npm run dev
4. Build for production
bash
npm run build
Deployment
This project can be deployed easily on:

GitHub Pages (via gh-pages package)

Vercel or Netlify (drag‑and‑drop build folder)

License
This project is for educational/demo purposes.
Feel free to fork and adapt for your own learning.
