import { useNavigate } from 'react-router-dom'
import { useCart } from '../CartContext'

function fmt(n) { return "Rp " + n.toLocaleString("id-ID") }

function Cart() {
  const navigate = useNavigate()
  const { cart, removeFromCart, total, increaseQty, decreaseQty } = useCart()

  if (cart.length === 0) return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        maxWidth: '600px', margin: '0 auto', padding: '2rem',
        textAlign: 'center', animation: 'fadeUp 0.5s ease both',
      }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '2rem', color: '#0F172A' }}>Keranjang Belanja</h1>
        <div style={{ padding: '4rem 0' }}>
          <div style={{ fontSize: '56px', marginBottom: '1rem' }}>🛒</div>
          <p style={{ fontSize: '16px', fontWeight: '600', color: '#0F172A', marginBottom: '0.5rem' }}>Keranjang kamu masih kosong</p>
          <p style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '2rem' }}>Yuk mulai belanja produk favoritmu</p>
          <button
            onClick={() => navigate('/products')}
            style={{
              padding: '12px 32px', backgroundColor: '#0F172A', color: '#fff',
              border: 'none', borderRadius: '10px', fontSize: '14px',
              fontWeight: '600', cursor: 'pointer',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Mulai Belanja
          </button>
        </div>
      </div>
    </>
  )

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .cart-wrap {
          max-width: 640px; margin: 0 auto; padding: 2.5rem 2rem;
          animation: fadeUp 0.4s ease both;
        }
        @media (max-width: 600px) {
          .cart-wrap { padding: 1.5rem 1rem; }
        }
      `}</style>

      <div className="cart-wrap" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#0F172A' }}>
        <p style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '2.5px', color: '#94A3B8', margin: '0 0 0.4rem', textTransform: 'uppercase' }}>
          TECHMART
        </p>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '2rem', lineHeight: 1.2 }}>
          Keranjang Belanja
        </h1>

        {/* Cart items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '1.5rem' }}>
          {cart.map(item => (
            <div key={item.id} style={{
              backgroundColor: '#fff', border: '1px solid #F1F5F9',
              borderRadius: '14px', padding: '1.1rem 1.25rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              {/* Product image or fallback */}
              <div style={{
                width: '56px', height: '56px', borderRadius: '10px',
                backgroundColor: '#F8FAFC', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, overflow: 'hidden',
              }}>
                {item.image ? (
                  <img
                    src={item.image} alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '6px' }}
                    onError={e => { e.target.style.display = 'none' }}
                  />
                ) : (
                  <span style={{ fontSize: '28px' }}>📦</span>
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '14px', fontWeight: '700', margin: '0 0 2px', color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.name}
                </p>
                <p style={{ fontSize: '12px', color: '#94A3B8', margin: '0 0 6px' }}>{item.brand}</p>
                <p style={{ fontSize: '14px', fontWeight: '700', margin: 0, color: '#0F172A' }}>
                  {fmt(item.price * item.qty)}
                </p>
              </div>

              {/* Qty Control */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                border: '1.5px solid #E2E8F0', borderRadius: '8px', padding: '4px 8px',
              }}>
                <button
                  onClick={() => decreaseQty(item.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#0F172A', fontWeight: '700', lineHeight: 1, padding: '0 2px' }}
                >
                  −
                </button>
                <span style={{ fontSize: '14px', fontWeight: '600', minWidth: '20px', textAlign: 'center', color: '#0F172A' }}>
                  {item.qty}
                </span>
                <button
                  onClick={() => increaseQty(item.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#0F172A', fontWeight: '700', lineHeight: 1, padding: '0 2px' }}
                >
                  +
                </button>
              </div>

              {/* Remove */}
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#CBD5E1', display: 'flex', padding: '4px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#EF4444'}
                onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{
          border: '1px solid #F1F5F9', borderRadius: '14px',
          padding: '1.25rem 1.5rem', marginBottom: '1rem',
          backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#64748B', marginBottom: '8px' }}>
            <span>{cart.reduce((s, i) => s + i.qty, 0)} item</span>
            <span>{fmt(total)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#64748B', marginBottom: '12px' }}>
            <span>Ongkir</span>
            <span style={{ color: '#22C55E', fontWeight: '600' }}>Gratis</span>
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            fontWeight: '700', fontSize: '16px',
            borderTop: '1px solid #F1F5F9', paddingTop: '12px',
            color: '#0F172A',
          }}>
            <span>Total</span>
            <span>{fmt(total)}</span>
          </div>
        </div>

        <button
          onClick={() => navigate('/checkout')}
          style={{
            width: '100%', padding: '14px',
            backgroundColor: '#0F172A', color: '#fff',
            border: 'none', borderRadius: '10px',
            fontSize: '15px', fontWeight: '600', cursor: 'pointer',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          Lanjut ke Checkout →
        </button>
      </div>
    </>
  )
}

export default Cart