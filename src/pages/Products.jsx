import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../CartContext'

const products = [
  { id:1, name:"MacBook Air M3", brand:"Apple", price:16999000, image:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-config-20220606?wid=820&hei=498&fmt=jpeg&qlt=90", cat:"Laptop", desc:"Laptop tipis dengan chip M3, baterai tahan seharian, performa luar biasa." },
  { id:2, name:"iPhone 15 Pro", brand:"Apple", price:19499000, image:"/img/ProductPict/Iphone-15-pro.webp", cat:"Smartphone", desc:"iPhone terkuat dengan titanium design dan kamera 48MP." },
  { id:3, name:"Samsung Galaxy S24", brand:"Samsung", price:13999000, image:"/img/ProductPict/Samsung-s24.jpg", cat:"Smartphone", desc:"Android flagship dengan AI terintegrasi dan layar dynamic AMOLED." },
  { id:4, name:"ASUS ROG Zephyrus", brand:"ASUS", price:24999000, image:"/img/ProductPict/Rog_zephyrus.jpeg", cat:"Laptop", desc:"Laptop gaming terkencang dengan RTX 4080 dan layar 240Hz." },
  { id:5, name:"Sony WH-1000XM5", brand:"Sony", price:4799000, image:"/img/ProductPict/SonyWH-1000XM5 .jpeg", cat:"Audio", desc:"Headphone noise cancelling terbaik di kelasnya, baterai 30 jam." },
  { id:6, name:"AirPods Pro 2", brand:"Apple", price:3799000, image:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=400&hei=400&fmt=jpeg&qlt=90", cat:"Audio", desc:"TWS premium dengan active noise cancellation dan spatial audio." },
  { id:7, name:"iPad Pro 11", brand:"Apple", price:14999000, image:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202210?wid=400&hei=400&fmt=jpeg&qlt=90", cat:"Tablet", desc:"Tablet paling powerful dengan chip M2 dan layar Liquid Retina." },
  { id:8, name:"Samsung Tab S9", brand:"Samsung", price:10499000, image:"/img/ProductPict/Samsung-Tab-s9.jpeg", cat:"Tablet", desc:"Tablet Android premium dengan S Pen dan layar AMOLED 120Hz." },
  { id:9, name:"Asus Zenbook 14", brand:"ASUS", price:14000000, image:"/img/ProductPict/Zenbook14.jpeg", cat:"Laptop", desc:"Ultrabook yang sangat ringan dengan performa solid untuk produktivitas sehari-hari." },
  { id:10, name:"Samsung S25 Ultra", brand:"Samsung", price:18999000, image:"/img/ProductPict/Samsung-S25-Ultra.jpg", cat:"Smartphone", desc:"Smartphone terbaru dengan kamera 108MP dan layar 6.8 inci." },
  { id:11, name:"iPhone 16", brand:"Apple", price:14500000, image:"/img/ProductPict/Iphone-16.jpg", cat:"Smartphone", desc:"Generasi terbaru iPhone dengan desain baru dan performa lebih cepat." },
]

const cats = ["Semua", "Laptop", "Smartphone", "Audio", "Tablet"]

const catAccent = {
  Laptop: '#3B82F6',
  Smartphone: '#8B5CF6',
  Audio: '#F97316',
  Tablet: '#22C55E',
}

function fmt(n) { return "Rp " + n.toLocaleString("id-ID") }

function ProductCard({ p, index }) {
  const [hovered, setHovered] = useState(false)
  const [added, setAdded] = useState(false)
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const accent = catAccent[p.cat] || '#0F172A'

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart(p)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/products/${p.id}`)}
      style={{
        backgroundColor: '#fff',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid #F1F5F9',
        boxShadow: hovered ? '0 20px 40px rgba(0,0,0,0.10)' : '0 2px 12px rgba(0,0,0,0.05)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        animation: 'fadeUp 0.5s ease both',
        animationDelay: `${index * 60}ms`,
      }}
    >
      {/* Image */}
      <div style={{
        position: 'relative', height: '180px', backgroundColor: '#F8FAFC',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', flexShrink: 0,
      }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.06 }} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`pg-${p.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke={accent} strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#pg-${p.id})`} />
        </svg>
        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: accent, opacity: 0.10 }} />
        <img
          src={p.image} alt={p.name}
          style={{
            maxHeight: '140px', maxWidth: '80%', objectFit: 'contain', position: 'relative',
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
            transition: 'transform 0.4s ease',
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.10))',
          }}
          onError={e => { e.target.style.display = 'none' }}
        />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px',
          backgroundColor: accent,
          transform: hovered ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left', transition: 'transform 0.4s ease',
        }} />
      </div>

      {/* Content */}
      <div style={{ padding: '1.1rem 1.25rem 1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.5px', padding: '2px 9px', borderRadius: '20px', backgroundColor: `${accent}18`, color: accent }}>
            {p.cat}
          </span>
          <span style={{ fontSize: '11px', color: '#CBD5E1', fontWeight: '500', letterSpacing: '0.5px' }}>
            {p.brand.toUpperCase()}
          </span>
        </div>
        <h3 style={{ fontSize: '14px', fontWeight: '700', lineHeight: 1.4, color: '#0F172A', margin: '0 0 0.4rem' }}>
          {p.name}
        </h3>
        <p style={{ fontSize: '12.5px', lineHeight: 1.6, color: '#94A3B8', margin: '0 0 0.875rem', flex: 1 }}>
          {p.desc}
        </p>

        {/* Footer */}
        <div style={{ paddingTop: '0.875rem', borderTop: '1px solid #F1F5F9' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '15px', fontWeight: '700', color: '#0F172A' }}>{fmt(p.price)}</span>
            <button
              onClick={e => { e.stopPropagation(); navigate(`/products/${p.id}`) }}
              style={{
                padding: '5px 12px',
                backgroundColor: 'transparent',
                color: '#94A3B8',
                border: 'none', borderRadius: '8px', fontSize: '12px', fontWeight: '600',
                cursor: 'pointer', transition: 'color 0.2s ease',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: 'flex', alignItems: 'center', gap: '4px',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#0F172A'}
              onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}
            >
              Detail
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Add to Cart button */}
          <button
            onClick={handleAddToCart}
            style={{
              width: '100%', padding: '9px',
              backgroundColor: added ? '#22C55E' : (hovered ? accent : '#F1F5F9'),
              color: added ? '#fff' : (hovered ? '#fff' : '#475569'),
              border: 'none', borderRadius: '8px',
              fontSize: '12px', fontWeight: '600',
              cursor: 'pointer', transition: 'all 0.25s ease',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            }}
          >
            {added ? (
              <>
                <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Ditambahkan!
              </>
            ) : (
              <>
                <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                Tambah ke Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

function Products() {
  const [active, setActive] = useState("Semua")
  const [search, setSearch] = useState("")
  const [searchFocused, setSearchFocused] = useState(false)

  const filtered = products
    .filter(p => active === "Semua" || p.cat === active)
    .filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .products-wrap { padding: 3rem 2rem; }
        .products-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem; }
        .search-box { width: 260px; }
        .filter-scroll { display: flex; gap: 8px; margin-bottom: 2rem; flex-wrap: wrap; }
        .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 1.25rem; }
        @media (max-width: 640px) {
          .products-wrap { padding: 1.5rem 1rem !important; }
          .products-header { flex-direction: column; align-items: flex-start; }
          .search-box { width: 100% !important; }
          .filter-scroll { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; }
          .filter-scroll::-webkit-scrollbar { display: none; }
          .products-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 0.75rem !important; }
        }
      `}</style>

      <div className="products-wrap" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#0F172A', minHeight: '100vh', backgroundColor: '#FAFBFC' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

          {/* Header */}
          <div className="products-header">
            <div>
              <p style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '2.5px', color: '#94A3B8', margin: '0 0 0.4rem', textTransform: 'uppercase' }}>
                TECHMART STORE
              </p>
              <h1 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 4px', lineHeight: 1.2 }}>
                Semua Produk
              </h1>
              <p style={{ fontSize: '14px', color: '#94A3B8', margin: 0 }}>
                {filtered.length} produk ditemukan
              </p>
            </div>

            <div className="search-box" style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 16px',
              border: `1.5px solid ${searchFocused ? '#94A3B8' : '#E2E8F0'}`,
              borderRadius: '10px', backgroundColor: '#fff',
              transition: 'border-color 0.2s ease',
              boxShadow: searchFocused ? '0 0 0 3px rgba(148,163,184,0.15)' : 'none',
            }}>
              <svg width="15" height="15" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Cari produk atau brand..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                style={{
                  border: 'none', outline: 'none', fontSize: '13.5px',
                  width: '100%', backgroundColor: 'transparent', color: '#0F172A',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              />
              {search && (
                <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#CBD5E1', display: 'flex' }}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Filter pills */}
          <div className="filter-scroll">
            {cats.map(cat => {
              const isActive = active === cat
              const accent = catAccent[cat] || '#0F172A'
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  style={{
                    padding: '7px 18px', borderRadius: '20px', flexShrink: 0,
                    border: `1.5px solid ${isActive ? (cat === 'Semua' ? '#0F172A' : accent) : '#E2E8F0'}`,
                    backgroundColor: isActive ? (cat === 'Semua' ? '#0F172A' : accent) : '#fff',
                    color: isActive ? '#fff' : '#64748B',
                    cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                    transition: 'all 0.2s ease',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Grid atau Empty state */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 2rem', backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #F1F5F9' }}>
              <div style={{ fontSize: '48px', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0F172A', margin: '0 0 0.5rem' }}>Produk tidak ditemukan</h3>
              <p style={{ fontSize: '14px', color: '#94A3B8', margin: '0 0 1.5rem' }}>Coba kata kunci lain atau reset filter</p>
              <button
                onClick={() => { setSearch(''); setActive('Semua') }}
                style={{ padding: '9px 22px', backgroundColor: '#0F172A', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} p={p} index={i} />
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  )
}

export default Products