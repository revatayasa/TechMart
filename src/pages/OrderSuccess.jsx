import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

function OrderSuccess() {
  const navigate = useNavigate()
  const { state } = useLocation()

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useEffect(() => {
    if (!state?.nama) navigate('/')
  }, [state, navigate])

  if (!state?.nama) return null

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pop {
          0%   { transform: scale(0.5); opacity: 0; }
          70%  { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        .success-btn-primary:hover { opacity: 0.85 !important; }
        .success-btn-secondary:hover { border-color: #94A3B8 !important; }
      `}</style>

      <div style={{
        minHeight: '100vh', backgroundColor: '#FAFBFC',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '2rem',
      }}>
        <div style={{ maxWidth: '480px', width: '100%', textAlign: 'center', animation: 'fadeUp 0.5s ease both' }}>

          {/* Icon */}
          <div style={{
            width: '88px', height: '88px', borderRadius: '50%',
            backgroundColor: '#F0FDF4',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.5rem',
            animation: 'pop 0.5s 0.2s cubic-bezier(0.4, 0, 0.2, 1) both',
          }}>
            <svg width="40" height="40" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>

          <p style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '2.5px', color: '#94A3B8', margin: '0 0 0.5rem', textTransform: 'uppercase' }}>
            PESANAN BERHASIL
          </p>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0F172A', margin: '0 0 0.75rem', lineHeight: 1.2 }}>
            Terima kasih, {state.nama}!
          </h1>
          <p style={{ fontSize: '15px', color: '#64748B', lineHeight: 1.7, margin: '0 0 2rem' }}>
            Pesananmu sedang diproses dan akan segera dikirim ke{' '}
            <strong style={{ color: '#0F172A' }}>{state.kota}</strong>.
            Konfirmasi akan dikirim ke{' '}
            <strong style={{ color: '#0F172A' }}>{state.email}</strong>.
          </p>

          {/* Info box */}
          <div style={{
            backgroundColor: '#fff', border: '1px solid #F1F5F9',
            borderRadius: '16px', padding: '1.25rem 1.5rem',
            marginBottom: '2rem', textAlign: 'left',
            boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
          }}>
            {[
              { label: 'Nama', value: state.nama },
              { label: 'Email', value: state.email },
              { label: 'No. HP', value: state.hp },
              { label: 'Alamat', value: state.alamat },
              { label: 'Kota', value: state.kota },
              { label: 'Total Pembayaran', value: 'Rp ' + state.total.toLocaleString('id-ID') },
            ].map(({ label, value }, i, arr) => (
              <div key={label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                padding: '8px 0',
                borderBottom: i < arr.length - 1 ? '1px solid #F8FAFC' : 'none',
              }}>
                <span style={{ fontSize: '13px', color: '#94A3B8', fontWeight: '500' }}>{label}</span>
                <span style={{ fontSize: '13px', color: '#0F172A', fontWeight: '600', textAlign: 'right', maxWidth: '60%' }}>{value}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="success-btn-primary"
              onClick={() => navigate('/')}
              style={{
                padding: '11px 28px', backgroundColor: '#0F172A', color: '#fff',
                border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
                cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: 'opacity 0.2s',
              }}
            >
              Kembali ke Beranda
            </button>
            <button
              className="success-btn-secondary"
              onClick={() => navigate('/products')}
              style={{
                padding: '11px 28px', backgroundColor: '#fff', color: '#0F172A',
                border: '1.5px solid #E2E8F0', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
                cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: 'border-color 0.2s',
              }}
            >
              Belanja Lagi
            </button>
          </div>

        </div>
      </div>
    </>
  )
}

export default OrderSuccess