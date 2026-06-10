import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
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
  { id:11, name:"Iphone 16", brand:"Apple", price:14500000, image:"/img/ProductPict/Iphone-16.jpg", cat:"Smartphone", desc:"Generasi terbaru iPhone dengan desain baru dan performa lebih cepat." },
]

const catAccent = {
  Laptop: '#3B82F6',
  Smartphone: '#8B5CF6',
  Audio: '#F97316',
  Tablet: '#22C55E',
}

function fmt(n) { return "Rp " + n.toLocaleString("id-ID") }

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const product = products.find(p => p.id === parseInt(id))
  if (!product) return (
    <div style={{ padding: '2rem', fontFamily: "'Plus Jakarta Sans', sans-serif", textAlign: 'center', marginTop: '4rem' }}>
      <p style={{ fontSize: '48px', marginBottom: '1rem' }}>📭</p>
      <p style={{ fontSize: '16px', color: '#64748B' }}>Produk tidak ditemukan.</p>
      <button onClick={() => navigate('/products')} style={{ marginTop: '1rem', padding: '10px 24px', backgroundColor: '#0F172A', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
        Kembali ke Produk
      </button>
    </div>
  )

  const accent = catAccent[product.cat] || '#0F172A'

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <>
      <style>{`
        .pd-wrap {
          max-width: 780px; margin: 0 auto; padding: 2.5rem 2rem;
        }
        .pd-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 2.5rem; align-items: start;
        }
        @media (max-width: 600px) {
          .pd-wrap { padding: 1.5rem 1rem; }
          .pd-grid { grid-template-columns: 1fr !important; gap: 1.5rem; }
        }
      `}</style>

      <div className="pd-wrap" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#0F172A' }}>

        {/* Back button */}
        <button
          onClick={() => navigate('/products')}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '13px', fontWeight: '600', color: '#64748B',
            marginBottom: '2rem', padding: 0, transition: 'color 0.2s',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#0F172A'}
          onMouseLeave={e => e.currentTarget.style.color = '#64748B'}
        >
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Kembali ke Produk
        </button>

        <div className="pd-grid">
          {/* Gambar */}
          <div style={{
            position: 'relative',
            backgroundColor: '#F8FAFC', borderRadius: '20px',
            padding: '2rem', display: 'flex', alignItems: 'center',
            justifyContent: 'center', minHeight: '280px', overflow: 'hidden',
          }}>
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.06 }} xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="pd-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" fill="none" stroke={accent} strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#pd-grid)" />
            </svg>
            <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', backgroundColor: accent, opacity: 0.10 }} />
            <img
              src={product.image}
              alt={product.name}
              style={{ maxWidth: '100%', maxHeight: '240px', objectFit: 'contain', position: 'relative', filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.12))' }}
              onError={e => { e.target.src = 'https://placehold.co/300x300?text=No+Image' }}
            />
          </div>

          {/* Info */}
          <div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{
                fontSize: '11px', fontWeight: '700', letterSpacing: '0.5px',
                padding: '3px 10px', borderRadius: '20px',
                backgroundColor: `${accent}18`, color: accent,
              }}>
                {product.cat}
              </span>
              <span style={{ fontSize: '12px', color: '#CBD5E1', fontWeight: '600', letterSpacing: '0.5px' }}>
                {product.brand.toUpperCase()}
              </span>
            </div>

            <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '0.75rem', lineHeight: 1.3 }}>
              {product.name}
            </h1>
            <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              {product.desc}
            </p>
            <p style={{ fontSize: '26px', fontWeight: '700', marginBottom: '1.75rem', color: '#0F172A' }}>
              {fmt(product.price)}
            </p>

            {/* Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={handleAdd}
                style={{
                  width: '100%', padding: '13px',
                  backgroundColor: added ? '#22C55E' : '#0F172A',
                  color: '#fff', border: 'none', borderRadius: '10px',
                  fontSize: '14px', fontWeight: '600', cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}
              >
                {added ? (
                  <>
                    <svg width="16" height="16" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Ditambahkan!
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    Tambah ke Keranjang
                  </>
                )}
              </button>

              <button
                onClick={() => navigate('/cart')}
                style={{
                  width: '100%', padding: '13px',
                  backgroundColor: '#fff', color: '#0F172A',
                  border: '1.5px solid #E2E8F0', borderRadius: '10px',
                  fontSize: '14px', fontWeight: '600', cursor: 'pointer',
                  transition: 'border-color 0.2s ease',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#94A3B8'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#E2E8F0'}
              >
                Lihat Keranjang
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductDetail