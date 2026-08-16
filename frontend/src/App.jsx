import { useEffect, useMemo, useState } from 'react'
import { Search, UserRound, Heart, ShoppingBag, ArrowRight, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'
import { products } from './data/products'

const heroSlides = [
  {
    eyebrow: 'NEW COLLECTION',
    title: <>STYLE THAT<br />SPEAKS.</>,
    subtitle: 'CLOTHING & GLASSES FOR EVERY YOU.',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1800&q=90'
  },
  {
    eyebrow: 'THE EVERYDAY EDIT',
    title: <>EVERYDAY<br />ELEVATED.</>,
    subtitle: 'CLEAN ESSENTIALS. MODERN ATTITUDE.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1800&q=90'
  },
  {
    eyebrow: 'NEW SEASON',
    title: <>OWN YOUR<br />LOOK.</>,
    subtitle: 'CURATED PIECES FOR EVERY MOOD.',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=90'
  }
]

function App() {
  const [slide, setSlide] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [cartCount] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.88) el.classList.add('visible')
      })
    }
    reveal()
    window.addEventListener('scroll', reveal, { passive: true })
    return () => window.removeEventListener('scroll', reveal)
  }, [])

  const current = heroSlides[slide]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(q)) : products
  }, [query])

  const next = () => setSlide((slide + 1) % heroSlides.length)
  const prev = () => setSlide((slide - 1 + heroSlides.length) % heroSlides.length)

  return (
    <div className="app">
      <div className="announcement">FREE SHIPPING ON ORDERS ABOVE ₹499</div>

      <header className="topbar">
        <div className="utility">
          <span></span>
          <nav className="utility-links">
            <a>Track Order</a><i>|</i><a>Help</a><i>|</i><a>Store Locator</a>
          </nav>
        </div>

        <div className="mainnav">
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={20}/> : <Menu size={20}/>}
          </button>
          <div className="brand">URBANOVA</div>

          <nav className={`navlinks ${menuOpen ? 'open' : ''}`}>
            <a>NEW IN</a><a>MEN</a><a>WOMEN</a><a>CLOTHING</a><a>GLASSES</a><a>ACCESSORIES</a><a>SALE</a>
          </nav>

          <div className="actions">
            <div className="search-wrap">
              <Search size={18}/>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search"/>
            </div>
            <button aria-label="Account"><UserRound size={19}/></button>
            <button aria-label="Wishlist"><Heart size={19}/></button>
            <button className="bag" aria-label="Bag"><ShoppingBag size={19}/><b>{cartCount}</b></button>
          </div>
        </div>
      </header>

      <main className={loaded ? 'page-loaded' : ''}>
        <section className="hero">
          <img src={current.image} alt="" />
          <div className="hero-overlay"></div>
          <button className="slider left" onClick={prev}><ChevronLeft size={25}/></button>
          <button className="slider right" onClick={next}><ChevronRight size={25}/></button>
          <div className="hero-copy">
            <p>{current.eyebrow}</p>
            <h1>{current.title}</h1>
            <span>{current.subtitle}</span>
            <button className="primary">SHOP NOW <ArrowRight size={16}/></button>
          </div>
          <div className="dots">{heroSlides.map((_, i) => <button key={i} onClick={() => setSlide(i)} className={i === slide ? 'active' : ''}/>)}</div>
        </section>

        <section className="feature-grid reveal">
          <Feature title="CLOTHING" text="COMFORT. QUALITY. STYLE." image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85"/>
          <Feature title="GLASSES" text="SEE THE WORLD IN STYLE." image="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85"/>
        </section>

        <section className="arrivals reveal">
          <div className="section-heading">
            <div><h2>NEW ARRIVALS</h2><span></span></div>
            <button>VIEW ALL <ArrowRight size={15}/></button>
          </div>
          <div className="product-grid">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index}/>
            ))}
          </div>
          {!filtered.length && <div className="empty">No products found.</div>}
        </section>
      </main>

      <footer>
        <div className="footer-brand">URBANOVA</div>
        <span>Modern essentials for every you.</span>
      </footer>
    </div>
  )
}

function Feature({ title, text, image }) {
  return (
    <article className="feature">
      <img src={image} alt="" />
      <div className="feature-copy">
        <h3>{title}</h3><p>{text}</p><button>EXPLORE NOW <ArrowRight size={14}/></button>
      </div>
    </article>
  )
}

function ProductCard({ product, index = 0 }) {
  return (
    <article className="product" style={{ '--delay': `${index * 70}ms` }}>
      <div className="product-image">
        <img src={product.image} alt={product.name}/>
        {product.badge && <span>{product.badge}</span>}
        <button className="heart"><Heart size={17}/></button>
      </div>
      <div className="product-info">
        <p>{product.category}</p><h4>{product.name}</h4><strong>{product.price}</strong>
      </div>
    </article>
  )
}

export default App
