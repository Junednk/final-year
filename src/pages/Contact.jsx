import { useState } from 'react'
import { teamMembers } from '../data/data'
import { inp } from './Auth'

const SUBJECTS = ['General Inquiry','Job Partnership','Technical Question','Project Collaboration','Feedback','Bug Report','Other']

export function Contact() {
  const [form, setForm]       = useState({ name:'', email:'', subject:'', message:'' })
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())                                 e.name    = 'Required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email   = 'Valid email required'
    if (!form.subject)                                     e.subject = 'Select a subject'
    if (!form.message.trim() || form.message.length < 15)  e.message = 'Min 15 characters'
    return e
  }

  const submit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); setDone(true) }, 1500)
  }

  const Lbl = ({ c }) => (
    <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:'.65rem', color:'var(--muted)', letterSpacing:'.1em', marginBottom:'.45rem' }}>{c}</label>
  )
  const Err = ({ msg }) => msg ? <p style={{ fontFamily:'var(--mono)', fontSize:'.62rem', color:'var(--red)', marginTop:'.3rem' }}>⚠ {msg}</p> : null

  return (
    <div style={{ paddingTop:'60px', minHeight:'100vh' }}>
      {/* Header */}
      <div style={{ padding:'5rem 2.5rem 3rem', background:'var(--bg2)', borderBottom:'1px solid var(--border)' }}>
        <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
          <div className="sec-label">// CONTACT</div>
          <h1 style={{ fontSize:'clamp(2rem,5vw,3.5rem)', fontWeight:700, letterSpacing:'-.04em', marginBottom:'.75rem' }}>Get In Touch</h1>
          <p style={{ color:'var(--muted)', fontSize:'.97rem', lineHeight:1.75, maxWidth:'480px' }}>
            Have questions about our project, want to collaborate, or just say hello? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'3rem 2rem', display:'grid', gridTemplateColumns:'1fr 1.6fr', gap:'3rem', alignItems:'flex-start' }} id="contact-grid">

        {/* Left */}
        <div>
          <h2 style={{ fontFamily:'var(--mono)', fontSize:'.75rem', color:'var(--cyan)', letterSpacing:'.12em', marginBottom:'1.4rem' }}>CONTACT INFO</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:'.85rem', marginBottom:'2.5rem' }}>
            {[
              { icon:'📧', label:'EMAIL',    val:'team.workbridge@fyp.edu.in' },
              { icon:'📍', label:'LOCATION', val:'[Your College], India' },
              { icon:'📞', label:'PHONE',    val:'+91 98765 43210' },
              { icon:'🕐', label:'HOURS',    val:'Mon–Fri · 9 AM – 6 PM IST' },
            ].map((c, i) => (
              <div key={i} className="dark-card" style={{ padding:'1rem 1.2rem', display:'flex', gap:'.9rem', alignItems:'center' }}>
                <div style={{ width:'38px', height:'38px', borderRadius:'9px', background:'var(--cyan-dim)', border:'1px solid rgba(0,229,255,.18)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', flexShrink:0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontFamily:'var(--mono)', fontSize:'.6rem', color:'var(--muted)', letterSpacing:'.1em', marginBottom:'.18rem' }}>{c.label}</div>
                  <div style={{ fontWeight:600, fontSize:'.85rem', color:'var(--text)' }}>{c.val}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Team quick contacts */}
          <h2 style={{ fontFamily:'var(--mono)', fontSize:'.72rem', color:'var(--muted)', letterSpacing:'.1em', marginBottom:'1rem' }}>TEAM</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:'.6rem' }}>
            {teamMembers.map((m, i) => (
              <div key={i} style={{
                display:'flex', gap:'.75rem', alignItems:'center',
                background:'var(--surface)', border:'1px solid var(--border)',
                borderRadius:'9px', padding:'.75rem 1rem', transition:'border-color .2s',
              }}
              onMouseEnter={e=>e.currentTarget.style.borderColor=m.color}
              onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'}
              >
                <div style={{ width:'34px', height:'34px', borderRadius:'50%', background:`${m.color}18`, border:`1.5px solid ${m.color}`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--mono)', fontWeight:700, fontSize:'.72rem', color:m.color, flexShrink:0 }}>{m.initials}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:'.86rem', color:'var(--text)' }}>{m.name}</div>
                  <div style={{ fontFamily:'var(--mono)', fontSize:'.62rem', color:'var(--muted)', letterSpacing:'.03em', overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis' }}>{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="afu d2" style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'14px', padding:'2.5rem' }}>
          {done ? (
            <div style={{ textAlign:'center', padding:'3rem 0' }}>
              <div style={{ fontFamily:'var(--mono)', fontSize:'3rem', color:'var(--cyan)', marginBottom:'1rem', animation:'float 2s ease-in-out infinite' }}>✓</div>
              <h3 style={{ fontWeight:700, fontSize:'1.3rem', letterSpacing:'-.02em', marginBottom:'.6rem' }}>Message Sent!</h3>
              <p style={{ color:'var(--muted)', lineHeight:1.75, marginBottom:'2rem', fontSize:'.9rem' }}>
                Thanks <strong style={{color:'var(--text)'}}>{form.name}</strong>! Our team will reply within 24 hours.
              </p>
              <button className="btn-cyan" onClick={()=>{setDone(false);setForm({name:'',email:'',subject:'',message:''})}}>Send Another</button>
            </div>
          ) : (
            <>
              <h2 style={{ fontWeight:700, fontSize:'1.3rem', letterSpacing:'-.02em', marginBottom:'.4rem' }}>Send a Message</h2>
              <p style={{ fontFamily:'var(--mono)', fontSize:'.68rem', color:'var(--muted)', letterSpacing:'.06em', marginBottom:'2rem' }}>RESPONSE WITHIN 24 HOURS</p>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem' }} id="form-row">
                <div>
                  <Lbl c="FULL NAME *" />
                  <input placeholder="Your name" style={{...inp, borderColor:errors.name?'var(--red)':'var(--border2)'}}
                    value={form.name} onChange={e=>{setForm({...form,name:e.target.value});setErrors({...errors,name:''})}}
                    onFocus={e=>{if(!errors.name)e.target.style.borderColor='var(--cyan)'}}
                    onBlur={e=>{if(!errors.name)e.target.style.borderColor='var(--border2)'}}
                  />
                  <Err msg={errors.name} />
                </div>
                <div>
                  <Lbl c="EMAIL *" />
                  <input type="email" placeholder="you@email.com" style={{...inp, borderColor:errors.email?'var(--red)':'var(--border2)'}}
                    value={form.email} onChange={e=>{setForm({...form,email:e.target.value});setErrors({...errors,email:''})}}
                    onFocus={e=>{if(!errors.email)e.target.style.borderColor='var(--cyan)'}}
                    onBlur={e=>{if(!errors.email)e.target.style.borderColor='var(--border2)'}}
                  />
                  <Err msg={errors.email} />
                </div>
              </div>

              <div style={{ marginBottom:'1rem' }}>
                <Lbl c="SUBJECT *" />
                <select style={{...inp, cursor:'pointer', borderColor:errors.subject?'var(--red)':'var(--border2)'}}
                  value={form.subject} onChange={e=>{setForm({...form,subject:e.target.value});setErrors({...errors,subject:''})}}>
                  <option value="">Select subject…</option>
                  {SUBJECTS.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <Err msg={errors.subject} />
              </div>

              <div style={{ marginBottom:'1.75rem' }}>
                <Lbl c="MESSAGE *" />
                <textarea placeholder="Write your message (min 15 chars)…"
                  style={{...inp, minHeight:'120px', resize:'vertical', borderColor:errors.message?'var(--red)':'var(--border2)'}}
                  value={form.message} onChange={e=>{setForm({...form,message:e.target.value});setErrors({...errors,message:''})}}
                  onFocus={e=>{if(!errors.message)e.target.style.borderColor='var(--cyan)'}}
                  onBlur={e=>{if(!errors.message)e.target.style.borderColor='var(--border2)'}}
                />
                <div style={{ display:'flex', justifyContent:'space-between', marginTop:'.3rem' }}>
                  <Err msg={errors.message} />
                  <span style={{ fontFamily:'var(--mono)', fontSize:'.6rem', color:form.message.length>=15?'var(--cyan)':'var(--muted)', marginLeft:'auto' }}>{form.message.length}/15</span>
                </div>
              </div>

              <button className="btn-cyan" onClick={submit} disabled={loading} style={{ width:'100%', padding:'.9rem', opacity:loading?.7:1 }}>
                {loading ? 'SENDING…' : 'SEND MESSAGE →'}
              </button>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media(max-width:800px){ #contact-grid{grid-template-columns:1fr!important} #form-row{grid-template-columns:1fr!important} }
      `}</style>
    </div>
  )
}
