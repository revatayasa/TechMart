import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import articles from '../data/articlesData'

function ArticleDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const article = articles.find((a) => a.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!article) {
    return (
      <div style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'DM Sans', sans-serif",
        gap: '1rem',
      }}>
        <p style={{ fontSize: '48px' }}>📭</p>
        <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0F172A', margin: 0 }}>
          Artikel tidak ditemukan
        </h2>
        <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
          Artikel yang kamu cari tidak ada atau sudah dihapus.
        </p>
        <button
          onClick={() => navigate('/')}
          style={{
            marginTop: '0.5rem',
            padding: '10px 24px',
            backgroundColor: '#0F172A',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Kembali ke Beranda
        </button>
      </div>
    )
  }

  const otherArticles = articles.filter((a) => a.slug !== slug).slice(0, 2)

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .article-content h2 {
          font-size: 20px;
          font-weight: 700;
          color: #0F172A;
          margin: 2rem 0 0.75rem;
          font-family: 'DM Sans', sans-serif;
        }
        .article-content p {
          font-size: 16px;
          line-height: 1.85;
          color: #374151;
          margin: 0 0 1.25rem;
        }
        .back-btn:hover {
          background-color: #F1F5F9 !important;
        }
        .other-card:hover {
          box-shadow: 0 8px 24px rgba(0,0,0,0.10) !important;
          transform: translateY(-3px) !important;
        }
      `}</style>

      <div style={{ fontFamily: "'DM Sans', sans-serif", backgroundColor: '#FAFBFC', minHeight: '100vh' }}>

        {/* Hero Banner */}
        <div style={{
          backgroundColor: '#0F172A',
          padding: '4rem 2rem 5rem',
          position: 'relative',
          overflow: 'hidden',
          animation: 'fadeUp 0.5s ease both',
        }}>
          {/* Background pattern */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#fff" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>

          {/* Accent blob */}
          <div style={{
            position: 'absolute',
            top: '-60px',
            right: '-60px',
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            backgroundColor: article.accent,
            opacity: 0.15,
          }} />

          <div style={{ maxWidth: '760px', margin: '0 auto', position: 'relative' }}>
            {/* Back button */}
            <button
              className="back-btn"
              onClick={() => navigate(-1)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: '500',
                color: 'rgba(255,255,255,0.6)',
                background: 'none',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '8px',
                padding: '6px 14px',
                cursor: 'pointer',
                marginBottom: '2rem',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'background-color 0.2s ease',
              }}
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Kembali
            </button>

            {/* Badge */}
            <div style={{ marginBottom: '1rem' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                letterSpacing: '1px',
                padding: '4px 12px',
                borderRadius: '20px',
                backgroundColor: article.accent,
                color: '#fff',
              }}>
                {article.category.toUpperCase()}
              </span>
            </div>

            {/* Title */}
            <h1 style={{
              fontSize: '32px',
              fontWeight: '700',
              color: '#fff',
              lineHeight: 1.3,
              margin: '0 0 1.5rem',
              fontFamily: "'DM Serif Display', serif",
            }}>
              {article.title}
            </h1>

            {/* Meta */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                📅 {article.date}
              </span>
              <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                ⏱ {article.readTime} baca
              </span>
              <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                ✍️ Tim TechMart
              </span>
            </div>
          </div>
        </div>

        {/* Icon floating card */}
        <div style={{ maxWidth: '760px', margin: '-32px auto 0', padding: '0 2rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '64px',
            height: '64px',
            backgroundColor: '#fff',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
            fontSize: '32px',
            marginBottom: '2rem',
          }}>
            {article.icon}
          </div>
        </div>

        {/* Article Body */}
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 2rem 4rem', animation: 'fadeUp 0.5s 0.1s ease both' }}>

          {/* Summary box */}
          <div style={{
            backgroundColor: '#fff',
            border: `1.5px solid ${article.accent}30`,
            borderLeft: `4px solid ${article.accent}`,
            borderRadius: '12px',
            padding: '1.25rem 1.5rem',
            marginBottom: '2.5rem',
          }}>
            <p style={{ fontSize: '15px', lineHeight: 1.75, color: '#374151', margin: 0, fontStyle: 'italic' }}>
              {article.summary}
            </p>
          </div>

          {/* Content */}
          <div className="article-content">
            {article.content.map((block, i) => {
              if (block.type === 'heading') {
                return <h2 key={i}>{block.text}</h2>
              }
              return <p key={i}>{block.text}</p>
            })}
          </div>

          {/* Divider */}
          <div style={{ height: '1px', backgroundColor: '#E2E8F0', margin: '3rem 0' }} />

          {/* Tags */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '3rem' }}>
            {['Teknologi', article.category, 'TechMart'].map((tag) => (
              <span key={tag} style={{
                fontSize: '12px',
                fontWeight: '500',
                padding: '4px 12px',
                borderRadius: '20px',
                backgroundColor: '#F1F5F9',
                color: '#475569',
              }}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Other Articles */}
          {otherArticles.length > 0 && (
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0F172A', marginBottom: '1rem' }}>
                Artikel Lainnya
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {otherArticles.map((other) => (
                  <div
                    key={other.id}
                    className="other-card"
                    onClick={() => navigate(`/blog/${other.slug}`)}
                    style={{
                      backgroundColor: '#fff',
                      border: '1px solid #F1F5F9',
                      borderRadius: '12px',
                      padding: '1rem 1.25rem',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                    }}
                  >
                    <span style={{ fontSize: '24px' }}>{other.icon}</span>
                    <span style={{
                      display: 'inline-block',
                      fontSize: '10px',
                      fontWeight: '600',
                      padding: '2px 8px',
                      borderRadius: '20px',
                      backgroundColor: other.categoryColor.bg,
                      color: other.categoryColor.text,
                      marginLeft: '8px',
                      verticalAlign: 'middle',
                    }}>
                      {other.category}
                    </span>
                    <p style={{
                      fontSize: '13px',
                      fontWeight: '600',
                      color: '#0F172A',
                      margin: '0.5rem 0 0.25rem',
                      lineHeight: 1.4,
                    }}>
                      {other.title}
                    </p>
                    <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0 }}>{other.readTime} baca</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default ArticleDetail