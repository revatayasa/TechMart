import { useState } from 'react'
import articles from '../data/articlesData'
import { useNavigate } from 'react-router-dom'

function ArticleCard({ article, index }) {
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: '#fff', borderRadius: '16px', overflow: 'hidden',
        border: '1px solid #F1F5F9',
        boxShadow: hovered ? '0 20px 40px rgba(0,0,0,0.10)' : '0 2px 12px rgba(0,0,0,0.05)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex', flexDirection: 'column',
        animationDelay: `${index * 120}ms`,
        animation: 'fadeUp 0.5s ease both',
      }}
    >
      <div style={{ position: 'relative', height: '196px', backgroundColor: '#F8FAFC', overflow: 'hidden', flexShrink: 0 }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.08 }} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`grid-${article.id}`} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke={article.accent} strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${article.id})`} />
        </svg>
        <div style={{ position: 'absolute', top: '-24px', right: '-24px', width: '96px', height: '96px', borderRadius: '50%', backgroundColor: article.accent, opacity: 0.12 }} />
        <div style={{ position: 'absolute', bottom: '-16px', left: '24px', width: '60px', height: '60px', borderRadius: '50%', backgroundColor: article.accent, opacity: 0.08 }} />
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '52px',
          transform: hovered ? 'scale(1.12)' : 'scale(1)',
          transition: 'transform 0.4s ease',
          filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.12))',
        }}>
          {article.icon}
        </div>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px',
          backgroundColor: article.accent,
          transform: hovered ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left', transition: 'transform 0.4s ease',
        }} />
      </div>

      <div style={{ padding: '1.25rem 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <span style={{
            fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px',
            padding: '3px 10px', borderRadius: '20px',
            backgroundColor: article.categoryColor.bg, color: article.categoryColor.text,
          }}>
            {article.category}
          </span>
          <span style={{ fontSize: '12px', color: '#94A3B8' }}>{article.readTime} baca</span>
        </div>
        <h3 style={{ fontSize: '15px', fontWeight: '700', lineHeight: 1.45, color: '#0F172A', margin: '0 0 0.625rem' }}>
          {article.title}
        </h3>
        <p style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#64748B', margin: '0 0 1.25rem', flex: 1 }}>
          {article.summary}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid #F1F5F9' }}>
          <span style={{ fontSize: '12px', color: '#94A3B8' }}>{article.date}</span>
          <button
            onClick={() => navigate(`/blog/${article.slug}`)}
            style={{
              fontSize: '13px', fontWeight: '600', color: article.accent,
              background: 'none', border: 'none', padding: 0, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '4px', transition: 'gap 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.gap = '8px'}
            onMouseLeave={e => e.currentTarget.style.gap = '4px'}
          >
            Baca selengkapnya
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}

function ArticleSection() {
  const navigate = useNavigate()

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .article-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          max-width: 1100px;
          margin: 0 auto;
        }
        @media (max-width: 900px) {
          .article-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .article-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <section style={{ padding: '5rem 1.5rem', backgroundColor: '#FAFBFC' }}>
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          maxWidth: '1100px', margin: '0 auto 2.75rem', flexWrap: 'wrap', gap: '1rem',
        }}>
          <div>
            <p style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '2.5px', color: '#94A3B8', margin: '0 0 0.5rem', textTransform: 'uppercase' }}>
              DARI BLOG KAMI
            </p>
            <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0F172A', margin: 0, lineHeight: 1.2 }}>
              Tips & Ulasan Teknologi
            </h2>
          </div>
          <button
            onClick={() => navigate('/blog')}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              fontSize: '14px', fontWeight: '600', color: '#3B82F6',
              background: 'none', border: '1.5px solid #BFDBFE', borderRadius: '8px',
              padding: '8px 18px', cursor: 'pointer', transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#EFF6FF'; e.currentTarget.style.borderColor = '#93C5FD' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = '#BFDBFE' }}
          >
            Semua Artikel
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="article-grid">
          {articles.slice(0, 3).map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      </section>
    </>
  )
}

export default ArticleSection