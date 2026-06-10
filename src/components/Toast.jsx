import { useCart } from '../CartContext'

function Toast() {
  const { toasts } = useCart()

  return (
    <>
      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
      <div style={{
        position: 'fixed',
        bottom: '5rem',
        right: '1.5rem',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        pointerEvents: 'none',
      }}>
        {toasts.map(toast => (
          <div
            key={toast.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#0F172A',
              color: '#fff',
              padding: '12px 16px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: '500',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
              animation: 'toastIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              maxWidth: '280px',
            }}
          >
            <div style={{
              width: '28px', height: '28px', borderRadius: '8px',
              backgroundColor: '#22C55E',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: '600', fontSize: '13px' }}>Ditambahkan ke cart!</p>
              <p style={{
                margin: '1px 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.6)',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px',
              }}>
                {toast.productName}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Toast