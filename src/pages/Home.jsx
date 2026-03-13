import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { jobs, stats, features, teamMembers, milestones, resources } from '../data/data'
import JobCard from '../components/JobCard'

/* ── Particle canvas ── */
function ParticleCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current; if (!c) return
    const ctx = c.getContext('2d')
    let W = c.width = window.innerWidth
    let H = c.height = window.innerHeight
    const onResize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight }
    window.addEventListener('resize', onResize)
    const pts = Array.from({ length: 80 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.5 + .5, opacity: Math.random() * .5 + .1,
    }))
    let raf
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,229,255,${p.opacity})`
        ctx.fill()
        pts.forEach(q => {
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(0,229,255,${.07 * (1 - d / 120)})`
            ctx.lineWidth = .5; ctx.stroke()
          }
        })
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
}

export default function Home() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const docs = [
    {
      icon: '📄',
      title: 'Project Report',
      desc: 'Full technical documentation covering architecture, system design, and implementation details.',
      tag: 'PDF — 48 pages',
      action: 'Download PDF ↓',
      href: resources.reportPdf,
      download: true,
    },
    {
      icon: '🎬',
      title: 'Demo Video',
      desc: 'A complete walkthrough of all features — job search, apply flow, company profiles, and more.',
      tag: 'MP4 — 8 min',
      action: 'Watch Demo ↗',
      href: resources.demoVideo,
    },
    {
      icon: '💻',
      title: 'Source Code',
      desc: 'Full React + Vite + Node.js source on GitHub with setup guide, env config and deployment scripts.',
      tag: 'GitHub Repo',
      action: 'View on GitHub ↗',
      href: resources.githubRepo,
    },
  ]

  return (
    <div style={{ paddingTop: '60px' }}>

      {/* ════════════════ HERO ════════════════ */}
      <section style={{
        position: 'relative', overflow: 'hidden', minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', textAlign: 'center', padding: '6rem 2rem 4rem',
      }}>
        <ParticleCanvas />

        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0, opacity: .03,
          backgroundImage: 'linear-gradient(rgba(0,229,255,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.8) 1px,transparent 1px)',
          backgroundSize: '60px 60px', pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px' }}>
          {/* Badge */}
          <div className="afu" style={{
            display: 'inline-flex', alignItems: 'center', gap: '.6rem',
            border: '1px solid var(--border2)', borderRadius: '100px',
            padding: '.4rem 1.2rem', marginBottom: '2.5rem',
            fontFamily: 'var(--mono)', fontSize: '.72rem',
            color: 'var(--muted)', letterSpacing: '.12em',
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%', background: 'var(--cyan)',
              animation: 'pulse 2s ease-in-out infinite',
            }} />
            FINAL YEAR PROJECT — 2025
          </div>

          {/* Big hero title — exact style from recording */}
          <h1 className="afu d1" style={{
            fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
            fontWeight: 700, lineHeight: .92,
            letterSpacing: '-.04em', color: 'var(--text)',
            marginBottom: 0,
          }}>Job</h1>
          <h1 className="afu d2" style={{
            fontSize: 'clamp(3.2rem, 9vw, 7.8rem)',
            fontWeight: 700, lineHeight: .92,
            letterSpacing: '-.04em', color: 'var(--text)',
            marginBottom: 0,
          }}>Portal</h1>
          <h1 className="afu d3" style={{
            fontSize: 'clamp(2.8rem, 8vw, 7rem)',
            fontWeight: 700, lineHeight: .98,
            letterSpacing: '-.04em',
            background: 'linear-gradient(135deg, var(--cyan) 0%, #7c3aed 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '2.2rem',
          }}>WorkBridge</h1>

          <p className="afu d4" style={{
            color: 'var(--muted)', fontSize: 'clamp(.95rem, 2vw, 1.1rem)',
            lineHeight: 1.8, maxWidth: '560px', margin: '0 auto 2.8rem',
          }}>
            A full-stack job portal connecting India's top talent with leading companies — built with React + Vite as a final year computer science project.
          </p>

          {/* Hero Search */}
          <div className="afu d5" style={{
            display: 'flex', gap: '.5rem', maxWidth: '540px', margin: '0 auto 1.8rem',
            background: 'var(--surface)', border: '1px solid var(--border2)',
            borderRadius: '8px', padding: '.5rem',
          }}>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && navigate(`/jobs?q=${search}`)}
              placeholder="Search jobs, skills, companies…"
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: 'var(--text)', fontSize: '.9rem', padding: '.3rem .6rem',
                fontFamily: 'var(--font)',
              }}
            />
            <button className="btn-cyan"
              onClick={() => navigate(`/jobs?q=${search}`)}
              style={{ padding: '.55rem 1.3rem', borderRadius: '5px', fontSize: '.82rem' }}>
              Search →
            </button>
          </div>

          <div className="afu d6" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-cyan" onClick={() => navigate('/jobs')} style={{ padding: '.75rem 2rem' }}>
              Explore Jobs →
            </button>
            <button className="btn-ghost" onClick={() => navigate('/register')}>
              Post a Job ↗
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.35rem',
          fontFamily: 'var(--mono)', fontSize: '.62rem', color: 'var(--muted2)',
          letterSpacing: '.14em', animation: 'float 2.5s ease-in-out infinite',
        }}>scroll<span style={{ fontSize: '.9rem' }}>↓</span></div>
      </section>

      {/* ════════════════ STATS BAR ════════════════ */}
      <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto', padding: '0 2rem',
          display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
        }} id="stats-bar">
          {stats.map((s, i) => (
            <div key={i} className={`afu d${i + 1}`} style={{
              padding: '2rem 1rem', textAlign: 'center',
              borderRight: i < 3 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{
                fontFamily: 'var(--mono)', fontWeight: 700,
                fontSize: 'clamp(1.5rem,3vw,2.2rem)',
                color: 'var(--cyan)', letterSpacing: '-.03em', lineHeight: 1,
              }}>{s.value}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.1em', marginTop: '.35rem' }}>
                {s.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════ // 01 — ABOUT ════════════════ */}
      <section id="about" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div className="sec-label">// 01 — ABOUT</div>
        <h2 style={{ fontSize: 'clamp(2rem,5vw,3.8rem)', fontWeight: 700, letterSpacing: '-.04em', marginBottom: '1.5rem', lineHeight: 1 }}>
          What is WorkBridge
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center' }} className="about-grid">
          <div>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '.98rem', marginBottom: '1.5rem' }}>
              WorkBridge is a modern full-stack job portal developed as a Final Year Project by four Computer Science students. It demonstrates real-world engineering — React 18, Vite, React Router v6, Node.js, MongoDB, and responsive CSS.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '.98rem', marginBottom: '2rem' }}>
              The platform allows job seekers to search, filter, and apply for positions across India's top companies, while employers can post jobs and manage listings — all through a fast, intuitive interface.
            </p>
            <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
              {['React 18', 'Vite', 'React Router v6', 'Node.js', 'MongoDB'].map(t => (
                <span key={t} style={{
                  fontFamily: 'var(--mono)', fontSize: '.72rem',
                  border: '1px solid var(--border2)', borderRadius: '4px',
                  padding: '.25rem .7rem', color: 'var(--muted)', letterSpacing: '.04em',
                }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { n: '12K+', l: 'Live Jobs' },
              { n: '3.5K+', l: 'Companies' },
              { n: '8L+', l: 'Seekers' },
              { n: '94%', l: 'Placed' },
            ].map((s, i) => (
              <div key={i} className="dark-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--cyan)', letterSpacing: '-.03em' }}>{s.n}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--muted)', letterSpacing: '.1em', marginTop: '.3rem' }}>{s.l.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section id="features" style={{ padding: '6rem 2rem', background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="sec-label">// 02 — FEATURES</div>
          <h2 style={{ fontSize: 'clamp(2rem,5vw,3.8rem)', fontWeight: 700, letterSpacing: '-.04em', marginBottom: '.75rem', lineHeight: 1 }}>
            What We Built
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '.98rem', lineHeight: 1.75, maxWidth: '540px', marginBottom: '3.5rem' }}>
            Every component engineered for performance, usability, and a seamless job-seeking experience.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.25rem' }} className="features-grid">
            {features.map((f, i) => (
              <div key={i} className={`dark-card afu d${i + 1}`} style={{ padding: '2rem 1.8rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1.1rem' }}>{f.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '.65rem', color: 'var(--text)' }}>{f.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '.86rem', lineHeight: 1.75, marginBottom: '1.2rem' }}>{f.desc}</p>
                <span style={{
                  display: 'inline-block',
                  border: '1px solid var(--border2)', borderRadius: '4px',
                  padding: '.2rem .7rem',
                  fontFamily: 'var(--mono)', fontSize: '.68rem',
                  color: 'var(--muted)', letterSpacing: '.06em',
                }}>{f.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ FEATURED JOBS ════════════════ */}
      <section style={{ padding: '7rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="sec-label">// JOBS — FEATURED</div>
              <h2 style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', fontWeight: 700, letterSpacing: '-.04em', lineHeight: 1 }}>Top Openings</h2>
            </div>
            <button className="btn-ghost" onClick={() => navigate('/jobs')} style={{ fontSize: '.8rem', padding: '.6rem 1.3rem' }}>
              View All Jobs ↗
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1.1rem' }}>
            {jobs.filter(j => j.featured).map((j, i) => (
              <JobCard key={j.id} job={j} delay={`d${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ // 03 — TEAM ════════════════ */}
      <section id="team" style={{ padding: '7rem 2rem', background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="sec-label" style={{ justifyContent: 'center', display: 'flex' }}>// 03 — TEAM</div>
            <h2 style={{ fontSize: 'clamp(2rem,5vw,3.8rem)', fontWeight: 700, letterSpacing: '-.04em', lineHeight: 1 }}>The People Behind It</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.25rem' }} className="team-grid">
            {teamMembers.map((m, i) => (
              <div key={i} className={`dark-card afu d${i + 1}`} style={{ padding: '2.2rem 1.6rem', textAlign: 'center' }}>
                {/* Avatar — colored circle with initials */}
                <div style={{
                  width: '70px', height: '70px', borderRadius: '50%',
                  background: `${m.color}20`, border: `2px solid ${m.color}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.2rem',
                  fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '1.1rem', color: m.color,
                }}>{m.initials}</div>

                <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '.3rem' }}>{m.name}</h3>
                <div style={{
                  fontFamily: 'var(--mono)', fontSize: '.65rem',
                  color: m.color, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '1rem',
                }}>{m.role}</div>

                <p style={{ color: 'var(--muted)', fontSize: '.82rem', lineHeight: 1.75, marginBottom: '1.2rem' }}>{m.desc}</p>

                {/* Skills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.35rem', justifyContent: 'center', marginBottom: '1.3rem' }}>
                  {m.skills.map(s => (
                    <span key={s} style={{
                      fontFamily: 'var(--mono)', fontSize: '.62rem',
                      border: `1px solid ${m.color}30`, background: `${m.color}10`,
                      color: m.color, borderRadius: '4px', padding: '.15rem .5rem',
                    }}>{s}</span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '.5rem', justifyContent: 'center' }}>
                  {['github ↗', 'linkedin ↗'].map(l => (
                    <a key={l} href="#" style={{
                      fontFamily: 'var(--mono)', fontSize: '.65rem',
                      border: '1px solid var(--border)', borderRadius: '4px',
                      padding: '.22rem .65rem', color: 'var(--muted)',
                      letterSpacing: '.04em', transition: 'all .2s',
                    }}
                      onMouseEnter={e => { e.target.style.borderColor = m.color; e.target.style.color = m.color }}
                      onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--muted)' }}
                    >{l}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ // 04 — TIMELINE ════════════════ */}
      <section id="timeline" style={{ padding: '7rem 2rem' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="sec-label" style={{ justifyContent: 'center', display: 'flex' }}>// 04 — TIMELINE</div>
            <h2 style={{ fontSize: 'clamp(2rem,5vw,3.8rem)', fontWeight: 700, letterSpacing: '-.04em', lineHeight: 1 }}>Project Journey</h2>
          </div>

          {/* Vertical timeline */}
          <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>
            {/* Vertical line */}
            <div style={{
              position: 'absolute', left: '80px', top: 0, bottom: 0,
              width: '1px', background: 'var(--border)',
            }} />

            {milestones.map((m, i) => (
              <div key={i} className={`afu d${Math.min(i + 1, 6)}`} style={{
                display: 'flex', gap: '2rem', alignItems: 'flex-start',
                marginBottom: i < milestones.length - 1 ? '2.2rem' : 0,
              }}>
                {/* Date */}
                <div style={{
                  flexShrink: 0, width: '72px', textAlign: 'right',
                  fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)',
                  paddingTop: '.9rem', letterSpacing: '.04em',
                }}>{m.date}</div>

                {/* Dot on the line */}
                <div style={{
                  position: 'relative', flexShrink: 0, marginTop: '.88rem',
                }}>
                  <div style={{
                    width: '12px', height: '12px', borderRadius: '50%',
                    background: m.done ? 'var(--cyan)' : 'var(--surface2)',
                    border: `2px solid ${m.done ? 'var(--cyan)' : 'var(--border2)'}`,
                    boxShadow: m.done ? '0 0 10px var(--cyan-glow)' : 'none',
                    position: 'relative', zIndex: 1,
                  }} />
                </div>

                {/* Card */}
                <div className="dark-card" style={{
                  flex: 1, padding: '1.25rem 1.5rem',
                  borderColor: m.done ? 'var(--border)' : 'var(--border2)',
                  opacity: m.done ? 1 : .65,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '.4rem', flexWrap: 'wrap' }}>
                    <h3 style={{ fontWeight: 700, fontSize: '.98rem', color: 'var(--text)' }}>{m.title}</h3>
                    {!m.done && (
                      <span style={{
                        fontFamily: 'var(--mono)', fontSize: '.62rem',
                        border: '1px solid var(--amber)', borderRadius: '4px',
                        padding: '.12rem .5rem', color: 'var(--amber)', letterSpacing: '.08em',
                      }}>UPCOMING</span>
                    )}
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '.85rem', lineHeight: 1.7 }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ // 05 — DOCS ════════════════ */}
      <section id="docs" style={{ padding: '7rem 2rem', background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
            <div className="sec-label" style={{ justifyContent: 'center', display: 'flex' }}>// 05 — DOCUMENTATION</div>
            <h2 style={{ fontSize: 'clamp(2rem,5vw,3.8rem)', fontWeight: 700, letterSpacing: '-.04em', lineHeight: 1, marginBottom: '.9rem' }}>
              Resources &amp; Downloads
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '.97rem', lineHeight: 1.75, maxWidth: '480px', margin: '0 auto 3.5rem' }}>
              Everything you need to understand, evaluate, or build upon our work.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.25rem' }} className="docs-grid">
            {docs.map((d, i) => (
              <div key={i} className={`dark-card afu d${i + 1}`} style={{ padding: '2.2rem 1.8rem' }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '1.1rem' }}>{d.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '.6rem', color: 'var(--text)' }}>{d.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '.86rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>{d.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '.5rem' }}>
                  <span style={{
                    fontFamily: 'var(--mono)', fontSize: '.65rem', color: 'var(--muted)',
                    border: '1px solid var(--border)', borderRadius: '4px', padding: '.2rem .6rem',
                    letterSpacing: '.04em',
                  }}>{d.tag}</span>
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noreferrer"
                    download={d.download}
                    className="btn-ghost"
                    style={{ padding: '.4rem .9rem', fontSize: '.76rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    {d.action}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:900px) {
          #stats-bar { grid-template-columns:1fr 1fr!important; }
          #stats-bar>div:nth-child(2) { border-right:none!important; }
          #stats-bar>div:nth-child(1),#stats-bar>div:nth-child(2) { border-bottom:1px solid var(--border); }
          .about-grid  { grid-template-columns:1fr!important; gap:2rem!important; }
          .features-grid { grid-template-columns:1fr 1fr!important; }
          .team-grid   { grid-template-columns:1fr 1fr!important; }
          .docs-grid   { grid-template-columns:1fr!important; }
        }
        @media(max-width:580px) {
          .features-grid { grid-template-columns:1fr!important; }
          .team-grid     { grid-template-columns:1fr!important; }
        }
      `}</style>
    </div>
  )
}
