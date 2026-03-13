// Companies Page
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const companies = [
  { name:'TCS',         logo:'🔷', industry:'Technology', hq:'Mumbai',    size:'500,000+', jobs:1, year:1968, desc:"India's largest IT services company operating in 55+ countries." },
  { name:'Infosys',     logo:'🟦', industry:'Technology', hq:'Bengaluru', size:'300,000+', jobs:1, year:1981, desc:'Global leader in next-generation digital services and consulting.' },
  { name:'Wipro',       logo:'🟣', industry:'Technology', hq:'Hyderabad', size:'200,000+', jobs:1, year:1945, desc:'Multinational corporation providing IT, consulting and BPO services.' },
  { name:'Swiggy',      logo:'🟠', industry:'Food Tech',  hq:'Bengaluru', size:'5,000+',   jobs:1, year:2014, desc:"India's leading on-demand delivery platform serving 580+ cities." },
  { name:'Razorpay',    logo:'🔵', industry:'Fintech',    hq:'Bengaluru', size:'3,000+',   jobs:1, year:2014, desc:'Building next-generation payment infrastructure for Indian businesses.' },
  { name:'Zerodha',     logo:'🟢', industry:'Fintech',    hq:'Bengaluru', size:'1,000+',   jobs:1, year:2010, desc:"India's largest retail stockbroker by active clients." },
  { name:'CRED',        logo:'⚫', industry:'Fintech',    hq:'Bengaluru', size:'1,500+',   jobs:1, year:2018, desc:'Premium financial services platform for creditworthy Indians.' },
  { name:'Internshala', logo:'🔶', industry:'EdTech',     hq:'Delhi',     size:'500+',     jobs:1, year:2010, desc:'Empowering students with internships and fresher jobs across India.' },
]

const INDS = ['All', 'Technology', 'Fintech', 'Food Tech', 'EdTech']

export function Companies() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [ind, setInd] = useState('All')

  const filtered = companies.filter(c => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false
    if (ind !== 'All' && c.industry !== ind) return false
    return true
  })

  return (
    <div style={{ paddingTop: '60px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '5rem 2.5rem 3rem', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="sec-label">// COMPANIES</div>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 700, letterSpacing: '-.04em', marginBottom: '1.5rem' }}>
            Hiring Right Now
          </h1>
          {/* Search */}
          <div style={{ display: 'flex', gap: '.5rem', maxWidth: '480px', background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: '8px', padding: '.4rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', padding: '0 .4rem', color: 'var(--muted)' }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search companies…"
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: '.88rem', fontFamily: 'var(--font)', padding: '.3rem 0' }}
            />
          </div>
        </div>
      </div>

      {/* Industry tabs */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '.6rem 2.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '.3rem', overflowX: 'auto' }}>
          {INDS.map(i => (
            <button key={i} onClick={() => setInd(i)} style={{
              fontFamily: 'var(--mono)', fontSize: '.68rem', letterSpacing: '.08em',
              padding: '.45rem 1rem', borderRadius: '5px', border: 'none', cursor: 'pointer',
              background: ind === i ? 'var(--cyan)' : 'transparent',
              color: ind === i ? 'var(--bg)' : 'var(--muted)',
              transition: 'all .18s', whiteSpace: 'nowrap', fontWeight: ind === i ? 700 : 400,
            }}>{i.toUpperCase()}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '1.1rem' }}>
          {filtered.map((c, i) => (
            <div key={i} className={`dark-card afu d${Math.min(i + 1, 6)}`}
              style={{ padding: '1.8rem', cursor: 'pointer' }}
              onClick={() => navigate('/jobs')}
            >
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'var(--surface2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.7rem', flexShrink: 0 }}>{c.logo}</div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '.2rem', color: 'var(--text)' }}>{c.name}</h3>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', color: 'var(--cyan)', letterSpacing: '.06em' }}>{c.industry.toUpperCase()}</span>
                </div>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '.84rem', lineHeight: 1.7, marginBottom: '1.1rem' }}>{c.desc}</p>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                {[{ l: c.hq }, { l: c.size }, { l: `Est. ${c.year}` }].map((x, j) => (
                  <span key={j} style={{ fontFamily: 'var(--mono)', fontSize: '.66rem', color: 'var(--muted2)', letterSpacing: '.04em' }}>{x.l}</span>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--green)', letterSpacing: '.06em' }}>● {c.jobs} OPEN ROLE</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--cyan)' }}>EXPLORE →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
