import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

/* ══ Shared dark input style ══ */
export const inp = {
  width: '100%', padding: '.85rem 1rem',
  background: 'var(--surface2)', border: '1px solid var(--border2)',
  borderRadius: '8px', fontSize: '.9rem', color: 'var(--text)',
  outline: 'none', fontFamily: 'Space Grotesk, sans-serif', transition: 'border-color .2s',
}

/* ══════════════════════════════════════════════
   LOGIN
══════════════════════════════════════════════ */
export function Login() {
  const [role, setRole]     = useState('seeker')
  const [form, setForm]     = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoad]  = useState(false)
  const navigate = useNavigate()

  const validate = () => {
    const e = {}
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.password || form.password.length < 6)       e.password = 'Min 6 characters'
    return e
  }

  const submit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoad(true)
    setTimeout(() => { setLoad(false); navigate('/') }, 1400)
  }

  return (
    <div style={{ paddingTop: '60px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>

        <div style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
          <div style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--cyan)', marginBottom: '1rem' }}>&lt;FYP /&gt;</div>
          <h1 style={{ fontWeight: 700, fontSize: '1.7rem', letterSpacing: '-.03em', marginBottom: '.3rem' }}>Welcome Back</h1>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.08em' }}>SIGN IN TO WORKBRIDGE</p>
        </div>

        <div className="afi" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '2.5rem' }}>
          {/* Role toggle */}
          <div style={{ display: 'flex', background: 'var(--surface2)', borderRadius: '8px', padding: '.28rem', marginBottom: '1.75rem', border: '1px solid var(--border)' }}>
            {[{ k: 'seeker', l: 'JOB SEEKER' }, { k: 'employer', l: 'EMPLOYER' }].map(r => (
              <button key={r.k} onClick={() => setRole(r.k)} style={{
                flex: 1, padding: '.55rem', borderRadius: '6px', border: 'none',
                background: role === r.k ? 'var(--cyan)' : 'transparent',
                color: role === r.k ? 'var(--bg)' : 'var(--muted)',
                fontFamily: 'var(--mono)', fontSize: '.68rem', letterSpacing: '.08em',
                fontWeight: role === r.k ? 700 : 400, cursor: 'pointer', transition: 'all .2s',
              }}>{r.l}</button>
            ))}
          </div>

          {[
            { label: 'EMAIL', key: 'email', type: 'email', ph: role === 'employer' ? 'company@email.com' : 'you@email.com' },
            { label: 'PASSWORD', key: 'password', type: 'password', ph: '••••••••' },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontFamily: 'var(--mono)', fontSize: '.65rem', color: 'var(--muted)', letterSpacing: '.1em', marginBottom: '.45rem' }}>{f.label}</label>
              <input type={f.type} placeholder={f.ph}
                style={{ ...inp, borderColor: errors[f.key] ? 'var(--red)' : 'var(--border2)' }}
                value={form[f.key]}
                onChange={e => { setForm({ ...form, [f.key]: e.target.value }); setErrors({ ...errors, [f.key]: '' }) }}
                onFocus={e => { if (!errors[f.key]) e.target.style.borderColor = 'var(--cyan)' }}
                onBlur={e => { if (!errors[f.key]) e.target.style.borderColor = 'var(--border2)' }}
                onKeyDown={e => e.key === 'Enter' && submit()}
              />
              {errors[f.key] && <p style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', color: 'var(--red)', marginTop: '.3rem' }}>⚠ {errors[f.key]}</p>}
            </div>
          ))}

          <div style={{ textAlign: 'right', marginBottom: '1.5rem' }}>
            <a href="#" style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', color: 'var(--cyan)', letterSpacing: '.06em' }}>FORGOT PASSWORD?</a>
          </div>

          <button className="btn-cyan" onClick={submit} disabled={loading}
            style={{ width: '100%', padding: '.9rem', marginBottom: '1.25rem', opacity: loading ? .7 : 1 }}>
            {loading ? 'SIGNING IN…' : 'SIGN IN →'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '1.25rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            <span style={{ fontFamily: 'var(--mono)', fontSize: '.62rem', color: 'var(--muted2)', letterSpacing: '.08em' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
          </div>

          <div style={{ display: 'flex', gap: '.6rem' }}>
            {['GOOGLE', 'GITHUB'].map(s => (
              <button key={s} className="btn-ghost" style={{ flex: 1, padding: '.65rem', fontSize: '.7rem', fontFamily: 'var(--mono)', letterSpacing: '.08em' }}>{s}</button>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.04em' }}>
          NO ACCOUNT?{' '}
          <Link to="/register" style={{ color: 'var(--cyan)' }}>REGISTER →</Link>
        </p>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   REGISTER
══════════════════════════════════════════════ */
export function Register() {
  const [step, setStep]     = useState(1)
  const [role, setRole]     = useState('seeker')
  const [form, setForm]     = useState({ name: '', email: '', phone: '', company: '', password: '', confirm: '', agree: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoad]  = useState(false)
  const [done, setDone]     = useState(false)
  const navigate = useNavigate()

  const s1Valid = () => {
    const e = {}
    if (!form.name.trim())                                 e.name  = 'Required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.phone || form.phone.replace(/\D/,'').length < 10) e.phone = 'Valid phone required'
    return e
  }
  const s2Valid = () => {
    const e = {}
    if (role === 'employer' && !form.company.trim()) e.company  = 'Required'
    if (!form.password || form.password.length < 8)  e.password = 'Min 8 characters'
    if (form.password !== form.confirm)              e.confirm  = 'Passwords do not match'
    if (!form.agree)                                 e.agree    = 'Accept terms to continue'
    return e
  }

  const Lbl = ({ children }) => (
    <label style={{ display: 'block', fontFamily: 'var(--mono)', fontSize: '.65rem', color: 'var(--muted)', letterSpacing: '.1em', marginBottom: '.45rem' }}>{children}</label>
  )
  const Err = ({ msg }) => msg ? <p style={{ fontFamily: 'var(--mono)', fontSize: '.62rem', color: 'var(--red)', marginTop: '.3rem' }}>⚠ {msg}</p> : null

  return (
    <div style={{ paddingTop: '60px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>

        <div style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
          <div style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--cyan)', marginBottom: '1rem' }}>&lt;FYP /&gt;</div>
          <h1 style={{ fontWeight: 700, fontSize: '1.7rem', letterSpacing: '-.03em', marginBottom: '.3rem' }}>Create Account</h1>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.08em' }}>JOIN WORKBRIDGE IN 2 STEPS</p>
        </div>

        <div className="afi" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '2.5rem' }}>

          {done ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '3rem', color: 'var(--cyan)', marginBottom: '1rem', animation: 'float 2s ease-in-out infinite' }}>🎉</div>
              <h3 style={{ fontWeight: 700, fontSize: '1.3rem', letterSpacing: '-.02em', marginBottom: '.6rem' }}>Account Created!</h3>
              <p style={{ color: 'var(--muted)', fontSize: '.85rem', lineHeight: 1.7, marginBottom: '2rem' }}>Welcome, {form.name.split(' ')[0]}! Your WorkBridge account is ready.</p>
              <div style={{ display: 'flex', gap: '.75rem', justifyContent: 'center' }}>
                <button className="btn-cyan" onClick={() => navigate('/jobs')}>Browse Jobs →</button>
                <button className="btn-ghost" onClick={() => navigate('/')}>Go Home</button>
              </div>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div style={{ marginBottom: '.7rem' }}>
                <div style={{ display: 'flex', gap: '.4rem', marginBottom: '.5rem' }}>
                  {[1, 2].map(s => (
                    <div key={s} style={{ flex: 1, height: '3px', borderRadius: '100px', background: s <= step ? 'var(--cyan)' : 'var(--border)', transition: 'background .3s' }} />
                  ))}
                </div>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '.62rem', color: 'var(--muted)', letterSpacing: '.06em' }}>
                  STEP {step} / 2 — {step === 1 ? 'PERSONAL INFO' : 'ACCOUNT SETUP'}
                </span>
              </div>

              {/* Role tabs */}
              <div style={{ display: 'flex', background: 'var(--surface2)', borderRadius: '8px', padding: '.28rem', marginBottom: '1.6rem', border: '1px solid var(--border)', marginTop: '1rem' }}>
                {[{ k: 'seeker', l: 'JOB SEEKER' }, { k: 'employer', l: 'EMPLOYER' }].map(r => (
                  <button key={r.k} onClick={() => setRole(r.k)} style={{
                    flex: 1, padding: '.5rem', borderRadius: '6px', border: 'none',
                    background: role === r.k ? 'var(--cyan)' : 'transparent',
                    color: role === r.k ? 'var(--bg)' : 'var(--muted)',
                    fontFamily: 'var(--mono)', fontSize: '.65rem', letterSpacing: '.08em',
                    cursor: 'pointer', transition: 'all .2s', fontWeight: role === r.k ? 700 : 400,
                  }}>{r.l}</button>
                ))}
              </div>

              {step === 1 && (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.6rem' }}>
                    {[
                      { l: 'FULL NAME *',    k: 'name',  t: 'text',  ph: 'Your full name' },
                      { l: 'EMAIL *',        k: 'email', t: 'email', ph: 'you@email.com' },
                      { l: 'PHONE NUMBER *', k: 'phone', t: 'tel',   ph: '+91 98765 43210' },
                    ].map(f => (
                      <div key={f.k}>
                        <Lbl>{f.l}</Lbl>
                        <input type={f.t} placeholder={f.ph}
                          style={{ ...inp, borderColor: errors[f.k] ? 'var(--red)' : 'var(--border2)' }}
                          value={form[f.k]} onChange={e => { setForm({ ...form, [f.k]: e.target.value }); setErrors({ ...errors, [f.k]: '' }) }}
                          onFocus={e => { if (!errors[f.k]) e.target.style.borderColor = 'var(--cyan)' }}
                          onBlur={e => { if (!errors[f.k]) e.target.style.borderColor = 'var(--border2)' }}
                        />
                        <Err msg={errors[f.k]} />
                      </div>
                    ))}
                  </div>
                  <button className="btn-cyan" onClick={() => { const e = s1Valid(); if (Object.keys(e).length) { setErrors(e); return } setErrors({}); setStep(2) }} style={{ width: '100%', padding: '.9rem' }}>
                    CONTINUE — STEP 2 →
                  </button>
                </>
              )}

              {step === 2 && (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
                    {role === 'employer' && (
                      <div>
                        <Lbl>COMPANY NAME *</Lbl>
                        <input placeholder="Your company" style={{ ...inp, borderColor: errors.company ? 'var(--red)' : 'var(--border2)' }}
                          value={form.company} onChange={e => { setForm({ ...form, company: e.target.value }); setErrors({ ...errors, company: '' }) }}
                          onFocus={e => { if (!errors.company) e.target.style.borderColor = 'var(--cyan)' }}
                          onBlur={e => { if (!errors.company) e.target.style.borderColor = 'var(--border2)' }}
                        />
                        <Err msg={errors.company} />
                      </div>
                    )}
                    {[
                      { l: 'PASSWORD *',         k: 'password', t: 'password', ph: 'Min 8 characters' },
                      { l: 'CONFIRM PASSWORD *', k: 'confirm',  t: 'password', ph: 'Repeat password' },
                    ].map(f => (
                      <div key={f.k}>
                        <Lbl>{f.l}</Lbl>
                        <input type={f.t} placeholder={f.ph}
                          style={{ ...inp, borderColor: errors[f.k] ? 'var(--red)' : 'var(--border2)' }}
                          value={form[f.k]} onChange={e => { setForm({ ...form, [f.k]: e.target.value }); setErrors({ ...errors, [f.k]: '' }) }}
                          onFocus={e => { if (!errors[f.k]) e.target.style.borderColor = 'var(--cyan)' }}
                          onBlur={e => { if (!errors[f.k]) e.target.style.borderColor = 'var(--border2)' }}
                        />
                        <Err msg={errors[f.k]} />
                      </div>
                    ))}
                  </div>

                  {/* Password strength */}
                  {form.password && (
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', gap: '.3rem' }}>
                        {[form.password.length >= 8, /[A-Z]/.test(form.password), /[0-9]/.test(form.password), /[^A-Za-z0-9]/.test(form.password)].map((ok, i) => (
                          <div key={i} style={{ flex: 1, height: '3px', borderRadius: '100px', background: ok ? 'var(--cyan)' : 'var(--border)', transition: 'background .2s' }} />
                        ))}
                      </div>
                      <p style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', color: 'var(--muted)', marginTop: '.3rem', letterSpacing: '.04em' }}>
                        8+ chars · uppercase · number · special char
                      </p>
                    </div>
                  )}

                  <label style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start', marginBottom: '1.5rem', cursor: 'pointer', fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.55 }}>
                    <input type="checkbox" checked={form.agree}
                      onChange={e => { setForm({ ...form, agree: e.target.checked }); setErrors({ ...errors, agree: '' }) }}
                      style={{ marginTop: '2px', accentColor: 'var(--cyan)', width: '14px', height: '14px', flexShrink: 0 }}
                    />
                    <span>I agree to the <a href="#" style={{ color: 'var(--cyan)' }}>Terms</a> and <a href="#" style={{ color: 'var(--cyan)' }}>Privacy Policy</a></span>
                  </label>
                  <Err msg={errors.agree} />

                  <div style={{ display: 'flex', gap: '.75rem' }}>
                    <button className="btn-ghost" onClick={() => { setStep(1); setErrors({}) }} style={{ flex: 1 }}>← BACK</button>
                    <button className="btn-cyan" onClick={() => { const e = s2Valid(); if (Object.keys(e).length) { setErrors(e); return } setLoad(true); setTimeout(() => { setLoad(false); setDone(true) }, 1500) }}
                      disabled={loading} style={{ flex: 2, opacity: loading ? .7 : 1 }}>
                      {loading ? 'CREATING…' : 'CREATE ACCOUNT →'}
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {!done && (
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.04em' }}>
            HAVE AN ACCOUNT?{' '}
            <Link to="/login" style={{ color: 'var(--cyan)' }}>SIGN IN →</Link>
          </p>
        )}
      </div>
    </div>
  )
}
