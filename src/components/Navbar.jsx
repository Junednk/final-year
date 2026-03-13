import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'HOME' },
  { to: '/jobs', label: 'JOBS' },
  { to: '/companies', label: 'COMPANIES' },
  { to: '/#about', label: 'ABOUT' },
  { to: '/#team', label: 'TEAM' },
  { to: '/#timeline', label: 'TIMELINE' },
  { to: '/#docs', label: 'DOCS' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        height: '60px',
        background: scrolled ? 'rgba(5,8,16,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all .35s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 2.5rem',
      }}>


        <Link to="/" style={{
          fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '1rem',
          color: 'var(--cyan)', letterSpacing: '-.01em',
        }}>&lt;JNK /&gt;</Link>


        <ul className="hide-mob" style={{
          display: 'flex', gap: '2.2rem', listStyle: 'none', alignItems: 'center',
        }}>
          {LINKS.map(l => (
            <li key={l.to}>
              <a href={l.to.startsWith('/#') ? l.to : undefined}
                onClick={l.to.startsWith('/#') ? undefined : undefined}
                style={{
                  fontFamily: 'var(--mono)', fontSize: '.78rem',
                  fontWeight: 400, letterSpacing: '.1em',
                  color: pathname === l.to ? 'var(--text)' : 'var(--muted)',
                  transition: 'color .2s',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                onMouseLeave={e => e.target.style.color = pathname === l.to ? 'var(--text)' : 'var(--muted)'}
              >
                {l.to.startsWith('/#')
                  ? <a href={l.to} style={{ color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit', letterSpacing: 'inherit' }}>{l.label}</a>
                  : <Link to={l.to} style={{ color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit', letterSpacing: 'inherit' }}>{l.label}</Link>
                }
              </a>
            </li>
          ))}
        </ul>


        <div className="hide-mob" style={{ display: 'flex', gap: '.75rem', alignItems: 'center' }}>
          <Link to="/login" style={{
            fontFamily: 'var(--mono)', fontSize: '.76rem', color: 'var(--muted)',
            letterSpacing: '.06em', transition: 'color .2s',
          }}
            onMouseEnter={e => e.target.style.color = 'var(--text)'}
            onMouseLeave={e => e.target.style.color = 'var(--muted)'}
          >LOGIN</Link>
          <Link to="/register" className="btn-cyan" style={{
            padding: '.45rem 1.1rem', fontSize: '.78rem', borderRadius: '5px',
            fontFamily: 'var(--mono)', letterSpacing: '.06em',
          }}>POST JOB ↗</Link>
        </div>


        <button className="show-mob" onClick={() => setOpen(!open)} style={{
          background: 'none', border: '1px solid var(--border)',
          borderRadius: '6px', padding: '.35rem .6rem',
          color: 'var(--text)', fontSize: '1rem',
        }}>{open ? '✕' : '☰'}</button>
      </nav>


      {open && (
        <div className="afi" style={{
          position: 'fixed', top: '60px', left: 0, right: 0, zIndex: 999,
          background: 'rgba(5,8,16,.98)', borderBottom: '1px solid var(--border)',
          padding: '1.2rem 2rem 1.8rem',
          display: 'flex', flexDirection: 'column', gap: '.2rem',
        }}>
          {LINKS.map(l => (
            <a key={l.to} href={l.to.startsWith('/#') ? l.to : undefined} style={{
              padding: '.7rem .8rem', borderRadius: '7px',
              fontFamily: 'var(--mono)', fontSize: '.8rem', letterSpacing: '.08em',
              color: 'var(--muted)', transition: 'color .2s, background .2s',
            }}
              onClick={() => setOpen(false)}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.color = 'var(--text)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--muted)' }}
            >
              {l.to.startsWith('/#')
                ? l.label
                : <Link to={l.to} style={{ color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit', letterSpacing: 'inherit' }} onClick={() => setOpen(false)}>{l.label}</Link>
              }
            </a>
          ))}
          <div style={{ display: 'flex', gap: '.6rem', marginTop: '.8rem' }}>
            <Link to="/login" onClick={() => setOpen(false)} style={{ flex: 1, textAlign: 'center', padding: '.65rem', border: '1px solid var(--border)', borderRadius: '6px', fontFamily: 'var(--mono)', fontSize: '.76rem', color: 'var(--muted)', letterSpacing: '.06em' }}>LOGIN</Link>
            <Link to="/register" onClick={() => setOpen(false)} className="btn-cyan" style={{ flex: 1, textAlign: 'center', padding: '.65rem', borderRadius: '6px', fontFamily: 'var(--mono)', fontSize: '.76rem', letterSpacing: '.06em' }}>POST JOB ↗</Link>
          </div>
        </div>
      )}

      <style>{`
        @media(max-width:900px){ .hide-mob{display:none!important} }
        @media(min-width:901px){ .show-mob{display:none!important} }
      `}</style>
    </>
  )
}
