import { Link } from 'react-router-dom'
import { resources } from '../data/data'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '3rem 2.5rem 2rem',
      background: 'var(--bg2)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '3rem',
          paddingBottom: '2.5rem',
          borderBottom: '1px solid var(--border)',
        }} className="footer-grid">


          <div>
            <div style={{
              fontFamily: 'var(--mono)', fontWeight: 700,
              fontSize: '1.1rem', color: 'var(--cyan)',
              marginBottom: '1rem',
            }}>&lt;JNK /&gt;</div>
            <p style={{ color: 'var(--muted)', fontSize: '.85rem', lineHeight: 1.8, maxWidth: '240px', marginBottom: '1.5rem' }}>
              A full-featured Job Portal built as a Final Year Project — Computer Science &amp; Engineering 2025.
            </p>
            <div style={{ display: 'flex', gap: '.5rem' }}>
              {[
                { label: 'GitHub', href: resources.githubRepo },
                { label: 'LinkedIn', href: 'https://www.linkedin.com' },
                { label: 'Twitter', href: 'https://twitter.com' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
                  padding: '.35rem .75rem',
                  border: '1px solid var(--border)',
                  borderRadius: '5px',
                  fontFamily: 'var(--mono)', fontSize: '.65rem',
                  color: 'var(--muted)', letterSpacing: '.06em',
                  transition: 'all .2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)' }}
                >{s.label.toUpperCase()}</a>
              ))}
            </div>
          </div>

          {[
            { title: 'PLATFORM', links: ['Browse Jobs', 'Companies', 'Post a Job', 'Salary Guide'] },
            { title: 'PROJECT', links: ['About', 'Team', 'Timeline', 'Documentation'] },
            { title: 'ACCOUNT', links: ['Login', 'Register', 'Contact', 'Terms'] },
          ].map((col, i) => (
            <div key={i}>
              <h4 style={{
                fontFamily: 'var(--mono)', fontSize: '.68rem',
                color: 'var(--cyan)', letterSpacing: '.14em',
                marginBottom: '1.1rem',
              }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.65rem' }}>
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" style={{ fontSize: '.84rem', color: 'var(--muted)', transition: 'color .18s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--text)'}
                      onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                    >{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          paddingTop: '1.75rem', flexWrap: 'wrap', gap: '.75rem',
        }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted2)', letterSpacing: '.04em' }}>
            © 2025 WorkBridge — Final Year Project
          </span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted2)', letterSpacing: '.03em' }}>
            Built by Juned · Sufiyan · Musharraf · Mubeen
          </span>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ .footer-grid{grid-template-columns:1fr 1fr!important;gap:2rem!important} }
        @media(max-width:540px){ .footer-grid{grid-template-columns:1fr!important} }
      `}</style>
    </footer>
  )
}
