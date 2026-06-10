import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-12px); }
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        backgroundColor: '#FAFBFC',
        fontFamily: "'DM Sans', sans-serif",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}>
        <div style={{
          textAlign: 'center',
          animation: 'fadeUp 0.5s ease both',
          maxWidth: '420px',
        }}>
            

          {/* 404 */}
          <p style={{
            fontSize: '13px', fontWeight: '600', letterSpacing: '3px',
            color: '#94A3B8', textTransform: 'uppercase', margin: '0 0 0.75rem',
          }}>
            ERROR 404
          </p>
          <h1 style={{
            fontSize: '32px', fontWeight: '700', color: '#0F172A',
            margin: '0 0 0.75rem', lineHeight: 1.2,
          }}>
            Halaman tidak ditemukan
          </h1>
          <p style={{
            fontSize: '15px', color: '#94A3B8', lineHeight: 1.7,
            margin: '0 0 2rem',
          }}>
            Sepertinya halaman yang kamu cari tidak ada atau sudah dipindahkan.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                padding: '11px 28px',
                backgroundColor: '#0F172A', color: '#fff',
                border: 'none', borderRadius: '10px',
                fontSize: '14px', fontWeight: '600',
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Kembali ke Beranda
            </button>
            <button
              onClick={() => navigate('/products')}
              style={{
                padding: '11px 28px',
                backgroundColor: '#fff', color: '#0F172A',
                border: '1.5px solid #E2E8F0', borderRadius: '10px',
                fontSize: '14px', fontWeight: '600',
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#94A3B8'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#E2E8F0'}
            >
              Lihat Produk
            </button>
          </div>

        </div>
      </div>
    </>
  )
}

export default NotFound