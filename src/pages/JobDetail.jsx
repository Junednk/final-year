import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { jobs } from '../data/data'

export default function JobDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const job = jobs.find(j => j.id === Number(id))
  const [applied, setApplied] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', cover: '' })
  const [submitting, setSubmitting] = useState(false)

  if (!job) return (
    <div style={{ paddingTop: '120px', textAlign: 'center', padding: '8rem 2rem', minHeight: '100vh' }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: '5rem', color: 'var(--border2)', marginBottom: '1rem' }}>404</div>
      <h2 style={{ fontWeight: 700, marginBottom: '1rem' }}>Job Not Found</h2>
      <button className="btn-cyan" onClick={() => navigate('/jobs')}>← Back to Jobs</button>
    </div>
  )

  const related = jobs.filter(j => j.category === job.category && j.id !== job.id).slice(0, 2)

  const handleApply = () => {
    if (!form.name || !form.email) return
    setSubmitting(true)
    setTimeout(() => { setSubmitting(false); setApplied(true); setShowForm(false) }, 1400)
  }

  const responsibilities = [
    'Design and build high-performance, scalable features',
    'Lead technical discussions and architecture reviews',
    'Collaborate with product, design, and backend teams',
    'Mentor junior team members and review pull requests',
    'Integrate REST/GraphQL APIs with clean, typed code',
  ]
  const requirements = [
    `${job.exp} of relevant professional experience`,
    `Strong proficiency in: ${job.skills.join(', ')}`,
    'Excellent problem-solving and communication skills',
    'B.E./B.Tech in Computer Science or equivalent',
    'Portfolio or GitHub profile with notable projects',
  ]

  const inp = {
    width: '100%', padding: '.8rem 1rem', background: 'var(--surface)',
    border: '1px solid var(--border2)', borderRadius: '7px',
    fontSize: '.88rem', color: 'var(--text)', outline: 'none',
    fontFamily: 'var(--font)', transition: 'border-color .2s',
  }

  return (
    <div style={{ paddingTop: '60px', minHeight: '100vh' }}>

      {/* Breadcrumb */}
      <div style={{ padding: '.85rem 2.5rem', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '.5rem', fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--cyan)' }}>HOME</Link>
          <span>/</span>
          <Link to="/jobs" style={{ color: 'var(--cyan)' }}>JOBS</Link>
          <span>/</span>
          <span style={{ color: 'var(--muted)' }}>{job.title.toUpperCase()}</span>
        </div>
      </div>

      {/* Hero band */}
      <div style={{
        background: 'linear-gradient(135deg, var(--surface) 0%, var(--bg2) 100%)',
        borderBottom: '1px solid var(--border)',
        padding: '3rem 2.5rem',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{
              width: '68px', height: '68px', borderRadius: '14px', flexShrink: 0,
              background: 'var(--surface2)', border: '1px solid var(--border2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem',
            }}>{job.logo}</div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontWeight: 700, fontSize: 'clamp(1.4rem,3vw,2.2rem)', letterSpacing: '-.03em', marginBottom: '.3rem', color: 'var(--text)' }}>
                {job.title}
              </h1>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '.8rem', color: 'var(--cyan)', letterSpacing: '.06em' }}>
                {job.company}
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginTop: '.8rem' }}>
                {[job.type, job.level, job.remote ? 'Remote' : 'On-site', job.category].map((t, i) => (
                  <span key={i} style={{
                    fontFamily: 'var(--mono)', fontSize: '.65rem', letterSpacing: '.06em',
                    border: '1px solid var(--border2)', borderRadius: '4px',
                    padding: '.18rem .6rem', color: 'var(--muted)',
                  }}>{t}</span>
                ))}
                {job.featured && (
                  <span style={{
                    fontFamily: 'var(--mono)', fontSize: '.65rem', letterSpacing: '.06em',
                    border: '1px solid var(--cyan)', borderRadius: '4px',
                    padding: '.18rem .6rem', color: 'var(--cyan)',
                  }}>FEATURED</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 2rem', display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', alignItems: 'flex-start' }} id="detail-grid">

        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Quick info grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem' }} className="info-grid">
            {[
              { l: 'SALARY', v: job.salary },
              { l: 'LOCATION', v: job.location },
              { l: 'EXPERIENCE', v: job.exp },
              { l: 'POSTED', v: job.posted },
              { l: 'APPLICANTS', v: `${job.applicants} applied` },
              { l: 'DEADLINE', v: 'Apr 30, 2025' },
            ].map(x => (
              <div key={x.l} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '.9rem 1rem' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '.62rem', color: 'var(--muted)', letterSpacing: '.1em', marginBottom: '.25rem' }}>{x.l}</div>
                <div style={{ fontWeight: 600, fontSize: '.9rem', color: 'var(--text)' }}>{x.v}</div>
              </div>
            ))}
          </div>

          <Block title="About the Role">
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, fontSize: '.92rem' }}>
              We're looking for a <strong style={{ color: 'var(--text)' }}>{job.title}</strong> to join <strong style={{ color: 'var(--cyan)' }}>{job.company}</strong>. You will work across the full product lifecycle, collaborating with cross-functional teams to ship high-quality experiences to millions of users. This is a <strong style={{ color: 'var(--text)' }}>{job.type}</strong> {job.level}-level role based in {job.location}.
            </p>
          </Block>

          <Block title="Key Responsibilities">
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.7rem' }}>
              {responsibilities.map((r, i) => (
                <li key={i} style={{ display: 'flex', gap: '.75rem', alignItems: 'flex-start', color: 'var(--muted)', fontSize: '.9rem', lineHeight: 1.7 }}>
                  <span style={{ color: 'var(--cyan)', fontFamily: 'var(--mono)', fontSize: '.8rem', flexShrink: 0, marginTop: '.08rem' }}>→</span>{r}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Requirements">
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.7rem' }}>
              {requirements.map((r, i) => (
                <li key={i} style={{ display: 'flex', gap: '.75rem', alignItems: 'flex-start', color: 'var(--muted)', fontSize: '.9rem', lineHeight: 1.7 }}>
                  <span style={{ color: 'var(--purple)', fontFamily: 'var(--mono)', fontSize: '.8rem', flexShrink: 0, marginTop: '.08rem' }}>✓</span>{r}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Tech Stack Required">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
              {job.skills.map(s => (
                <span key={s} style={{
                  background: 'rgba(0,229,255,.07)', border: '1px solid rgba(0,229,255,.18)',
                  borderRadius: '5px', padding: '.3rem .85rem',
                  fontFamily: 'var(--mono)', fontSize: '.75rem', color: 'var(--cyan)', letterSpacing: '.04em',
                }}>{s}</span>
              ))}
            </div>
          </Block>
        </div>

        {/* Right sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'sticky', top: '76px' }}>

          {/* Apply card */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.75rem' }}>
            {applied ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <div style={{
                  width: '54px', height: '54px', borderRadius: '50%',
                  background: 'rgba(16,185,129,.12)', border: '2px solid #10b981',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', margin: '0 auto 1rem',
                }}>✓</div>
                <h3 style={{ fontWeight: 700, marginBottom: '.4rem' }}>Application Sent!</h3>
                <p style={{ color: 'var(--muted)', fontSize: '.8rem', lineHeight: 1.6 }}>
                  We'll notify you when {job.company} responds.
                </p>
              </div>
            ) : (
              <>
                <h3 style={{ fontWeight: 700, marginBottom: '.3rem' }}>Apply Now</h3>
                <p style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--muted)', letterSpacing: '.04em', marginBottom: '1.25rem' }}>DEADLINE: APR 30, 2025</p>
                <button className="btn-cyan" onClick={() => setShowForm(true)} style={{ width: '100%', padding: '.85rem', marginBottom: '.7rem' }}>
                  Apply for this Job →
                </button>
                <button onClick={() => setSaved(!saved)} style={{
                  width: '100%', padding: '.7rem',
                  background: saved ? 'rgba(245,158,11,.08)' : 'var(--surface2)',
                  color: saved ? 'var(--amber)' : 'var(--muted)',
                  border: `1px solid ${saved ? 'var(--amber)' : 'var(--border)'}`,
                  borderRadius: '7px', fontFamily: 'var(--mono)', fontSize: '.72rem',
                  letterSpacing: '.06em', cursor: 'pointer', transition: 'all .2s',
                }}>{saved ? '★ SAVED' : '☆ SAVE JOB'}</button>
              </>
            )}
          </div>

          {/* Company */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.4rem' }}>
            <h3 style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.1em', marginBottom: '1rem' }}>COMPANY</h3>
            <div style={{ display: 'flex', gap: '.9rem', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'var(--surface2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>{job.logo}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '.95rem', color: 'var(--text)' }}>{job.company}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--muted)', letterSpacing: '.04em' }}>{job.category}</div>
              </div>
            </div>
            <button onClick={() => navigate('/companies')} className="btn-ghost" style={{ width: '100%', padding: '.6rem', fontSize: '.76rem' }}>
              View Profile →
            </button>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.4rem' }}>
              <h3 style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.1em', marginBottom: '1rem' }}>SIMILAR JOBS</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                {related.map(rj => (
                  <div key={rj.id} onClick={() => navigate(`/jobs/${rj.id}`)} style={{
                    display: 'flex', gap: '.7rem', alignItems: 'center',
                    padding: '.7rem .8rem', borderRadius: '8px',
                    background: 'var(--surface2)', cursor: 'pointer', transition: 'border-color .2s',
                    border: '1px solid var(--border)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--cyan)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  >
                    <span style={{ fontSize: '1.2rem' }}>{rj.logo}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '.82rem', fontWeight: 600, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', color: 'var(--text)' }}>{rj.title}</div>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: '.66rem', color: 'var(--muted)' }}>{rj.company}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Apply Modal */}
      {showForm && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,.75)',
          zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1.5rem', backdropFilter: 'blur(8px)',
        }} onClick={e => e.target === e.currentTarget && setShowForm(false)}>
          <div className="afi" style={{
            background: 'var(--surface)', border: '1px solid var(--border2)',
            borderRadius: '16px', padding: '2.5rem', width: '100%', maxWidth: '460px',
          }}>
            {submitting ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 0' }}>
                <div style={{ fontSize: '2rem', animation: 'spin 1s linear infinite', display: 'inline-block', marginBottom: '1rem' }}>⏳</div>
                <p style={{ fontFamily: 'var(--mono)', fontSize: '.8rem', color: 'var(--muted)', letterSpacing: '.06em' }}>SUBMITTING APPLICATION…</p>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.75rem' }}>
                  <div>
                    <h2 style={{ fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-.02em', marginBottom: '.2rem' }}>Apply for Role</h2>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: '.72rem', color: 'var(--cyan)' }}>{job.title} — {job.company}</span>
                  </div>
                  <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '1.3rem', cursor: 'pointer', lineHeight: 1 }}>✕</button>
                </div>

                {[
                  { label: 'Full Name *', key: 'name', type: 'text', ph: 'Your name' },
                  { label: 'Email *', key: 'email', type: 'email', ph: 'you@email.com' },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--muted)', letterSpacing: '.08em', marginBottom: '.45rem' }}>{f.label}</label>
                    <input type={f.type} placeholder={f.ph} style={inp}
                      value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border2)'}
                    />
                  </div>
                ))}

                <div style={{ marginBottom: '1.6rem' }}>
                  <label style={{ display: 'block', fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--muted)', letterSpacing: '.08em', marginBottom: '.45rem' }}>COVER LETTER</label>
                  <textarea placeholder="Why are you a great fit?" style={{ ...inp, minHeight: '100px', resize: 'vertical' }}
                    value={form.cover} onChange={e => setForm({ ...form, cover: e.target.value })}
                    onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border2)'}
                  />
                </div>

                <div style={{ display: 'flex', gap: '.75rem' }}>
                  <button className="btn-ghost" onClick={() => setShowForm(false)} style={{ flex: 1 }}>Cancel</button>
                  <button className="btn-cyan" onClick={handleApply} style={{ flex: 2 }}>Submit Application →</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media(max-width:900px){ #detail-grid{grid-template-columns:1fr!important} .info-grid{grid-template-columns:1fr 1fr!important} }
        @media(max-width:480px){ .info-grid{grid-template-columns:1fr!important} }
      `}</style>
    </div>
  )
}

function Block({ title, children }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.75rem' }}>
      <h2 style={{ fontFamily: 'var(--mono)', fontSize: '.72rem', color: 'var(--cyan)', letterSpacing: '.12em', marginBottom: '1.2rem', paddingBottom: '.9rem', borderBottom: '1px solid var(--border)' }}>
        {title.toUpperCase()}
      </h2>
      {children}
    </div>
  )
}
