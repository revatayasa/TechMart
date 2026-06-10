import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../CartContext'

function Navbar() {
  const { cart } = useCart()
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/blog', label: 'Blog' },
  ]

  return (
    <>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 1.5rem',
        height: '64px',
        borderBottom: '1px solid #F1F5F9',
        backgroundColor: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
          <img src="/img/Icon/Logotechmart.png" alt="TechMart" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center', '@media(max-width:640px)': { display: 'none' } }}
          className="desktop-nav">
          {navLinks.map(({ to, label }) => {
            const isActive = pathname === to || (to !== '/' && pathname.startsWith(to))
            return (
              <Link key={to} to={to} style={{
                textDecoration: 'none', fontSize: '14px',
                fontWeight: isActive ? '600' : '500',
                color: isActive ? '#0F172A' : '#64748B',
                padding: '6px 14px', borderRadius: '8px',
                backgroundColor: isActive ? '#F1F5F9' : 'transparent',
                transition: 'all 0.2s ease',
              }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = '#0F172A'; e.currentTarget.style.backgroundColor = '#F8FAFC' } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = '#64748B'; e.currentTarget.style.backgroundColor = 'transparent' } }}
              >
                {label}
              </Link>
            )
          })}
          <Link to="/cart" style={{
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px',
            backgroundColor: '#0F172A', color: '#fff',
            padding: '8px 18px', borderRadius: '10px',
            fontSize: '14px', fontWeight: '600', marginLeft: '8px',
            transition: 'background-color 0.2s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1E293B'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0F172A'}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Cart
            {totalItems > 0 && (
              <span style={{ backgroundColor: '#fff', color: '#0F172A', borderRadius: '20px', padding: '1px 8px', fontSize: '12px', fontWeight: '700' }}>
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile: Cart + Hamburger */}
        <div style={{ display: 'none', alignItems: 'center', gap: '10px' }} className="mobile-nav">
          <Link to="/cart" style={{
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px',
            backgroundColor: '#0F172A', color: '#fff',
            padding: '7px 14px', borderRadius: '10px',
            fontSize: '13px', fontWeight: '600',
          }}>
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && (
              <span style={{ backgroundColor: '#fff', color: '#0F172A', borderRadius: '20px', padding: '1px 7px', fontSize: '11px', fontWeight: '700' }}>
                {totalItems}
              </span>
            )}
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px',
          }}>
            {menuOpen ? (
              <svg width="22" height="22" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="22" height="22" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: '64px', left: 0, right: 0,
          backgroundColor: '#fff', borderBottom: '1px solid #F1F5F9',
          padding: '1rem 1.5rem', zIndex: 99,
          display: 'flex', flexDirection: 'column', gap: '4px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        }}>
          {navLinks.map(({ to, label }) => {
            const isActive = pathname === to || (to !== '/' && pathname.startsWith(to))
            return (
              <Link key={to} to={to}
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: 'none', fontSize: '15px',
                  fontWeight: isActive ? '600' : '500',
                  color: isActive ? '#0F172A' : '#64748B',
                  padding: '12px 14px', borderRadius: '10px',
                  backgroundColor: isActive ? '#F1F5F9' : 'transparent',
                }}
              >
                {label}
              </Link>
            )
          })}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
        }
      `}</style>
    </>
  )
}

export default Navbar