import { useNavigate } from 'react-router-dom'
import ArticleSection from '../components/ArticleSection'

function Home() {
  const navigate = useNavigate()

  return (
    <>
      <style>{`
        .hero-title { font-size: 52px; }
        .hero-desc { font-size: 18px; }
        .feature-grid { grid-template-columns: repeat(3, 1fr) !important; }
        .brand-list { gap: 3rem; }
        @media (max-width: 640px) {
          .hero-title { font-size: 36px !important; }
          .hero-desc { font-size: 15px !important; }
          .feature-grid { grid-template-columns: 1fr !important; }
          .brand-list { gap: 1.5rem !important; }
        }
      `}</style>

      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#111' }}>

        {/* Hero Section */}
        <section style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '6rem 1.5rem',
          backgroundImage: 'url(/img/BackgroundHeader.png)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat', position: 'relative',
          minHeight: '80vh',
        }}>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={{ fontSize: '13px', letterSpacing: '3px', color: 'rgba(255,255,255,0.75)', marginBottom: '1rem' }}>
              SELAMAT DATANG DI
            </p>
            <h1 className="hero-title" style={{ fontWeight: '700', marginBottom: '1.5rem', lineHeight: 1.1, color: '#fff' }}>
              TechMart
            </h1>
            <p className="hero-desc" style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '480px', marginBottom: '2.5rem', lineHeight: 1.7 }}>
              Temukan elektronik terbaik dengan harga terjangkau. Kualitas premium, pengalaman belanja yang mudah.
            </p>
            <button onClick={() => navigate('/products')} style={{
              padding: '14px 36px', backgroundColor: '#fff', color: '#111',
              border: 'none', borderRadius: '8px', fontSize: '15px',
              fontWeight: '600', cursor: 'pointer',
            }}>
              Lihat Produk
            </button>
          </div>
        </section>

        {/* Fitur Unggulan */}
        <section style={{
          display: 'grid', gap: '1px',
          backgroundColor: '#e5e5e5',
          borderTop: '1px solid #e5e5e5',
          borderBottom: '1px solid #e5e5e5',
        }} className="feature-grid">
          {[
            { icon: '/img/Icon Home/gratisOngkir.png', title: 'Gratis Ongkir', desc: 'Untuk pembelian di atas Rp 500.000' },
            { icon: '/img/Icon Home/produkOri.png', title: 'Produk Original', desc: 'Garansi resmi semua produk' },
            { icon: '/img/Icon Home/mudahReturn.png', title: 'Mudah Return', desc: 'Retur dalam 30 hari tanpa ribet' },
          ].map((item) => (
            <div key={item.title} style={{ backgroundColor: '#fff', padding: '2.5rem 2rem', textAlign: 'center' }}>
              <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <img src={item.icon} alt={item.title} style={{ width: '68px', height: '68px', objectFit: 'contain' }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ fontSize: '14px', color: '#888', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Brand Section */}
        <section style={{ padding: '4rem 1.5rem', textAlign: 'center', backgroundColor: '#fff' }}>
          <p style={{ fontSize: '13px', letterSpacing: '2px', color: '#aaa', marginBottom: '2rem' }}>
            BRAND YANG KAMI JUAL
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }} className="brand-list">
            {['Apple', 'Samsung', 'Sony', 'ASUS', 'Xiaomi', 'Dell'].map((brand) => (
              <span key={brand} style={{ fontSize: '18px', fontWeight: '600', color: '#bbb' }}>{brand}</span>
            ))}
          </div>
        </section>

        {/* Artikel Blog */}
        <ArticleSection />

      </div>
    </>
  )
}

export default Home