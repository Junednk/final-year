import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { jobs } from '../data/data'
import JobCard from '../components/JobCard'

const TYPES  = ['Full-time', 'Internship', 'Part-time', 'Freelance']
const CATS   = ['Engineering', 'Design', 'Data', 'Product']
const LEVELS = ['Entry', 'Mid', 'Senior']

export default function Jobs() {
  const [sp] = useSearchParams()
  const [search, setSearch]   = useState(sp.get('q') || '')
  const [types, setTypes]     = useState([])
  const [cats, setCats]       = useState([])
  const [levels, setLevels]   = useState([])
  const [remote, setRemote]   = useState(false)
  const [sort, setSort]       = useState('newest')

  const toggle = (arr, fn, v) => fn(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v])

  const filtered = useMemo(() => {
    let r = jobs.filter(j => {
      const q = search.toLowerCase()
      if (q && !j.title.toLowerCase().includes(q) && !j.company.toLowerCase().includes(q) && !j.skills.some(s => s.toLowerCase().includes(q))) return false
      if (types.length && !types.includes(j.type)) return false
      if (cats.length && !cats.includes(j.category)) return false
      if (levels.length && !levels.includes(j.level)) return false
      if (remote && !j.remote) return false
      return true
    })
    if (sort === 'featured') r = [...r].sort((a, b) => b.featured - a.featured)
    return r
  }, [search, types, cats, levels, remote, sort])

  const activeCount = types.length + cats.length + levels.length + (remote ? 1 : 0)

  return (
    <div style={{ paddingTop: '60px', minHeight: '100vh' }}>

      {/* Page header */}
      <div style={{ padding: '4rem 2.5rem 2.5rem', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="sec-label">// BROWSE JOBS</div>
          <h1 style={{ fontSize: 'clamp(1.8rem,5vw,3.2rem)', fontWeight: 700, letterSpacing: '-.04em', marginBottom: '1.5rem' }}>
            Find Your Next Role
          </h1>
          {/* Search bar */}
          <div style={{
            display: 'flex', gap: '.5rem', maxWidth: '640px',
            background: 'var(--surface)', border: '1px solid var(--border2)',
            borderRadius: '8px', padding: '.45rem',
          }}>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search jobs, skills, companies…"
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: 'var(--text)', fontSize: '.9rem', padding: '.3rem .6rem',
                fontFamily: 'var(--font)',
              }}
            />
            <select value={sort} onChange={e => setSort(e.target.value)} style={{
              background: 'var(--surface2)', border: '1px solid var(--border)',
              borderRadius: '5px', color: 'var(--muted)', fontFamily: 'var(--mono)',
              fontSize: '.72rem', padding: '.4rem .7rem', cursor: 'pointer',
            }}>
              <option value="newest">Newest</option>
              <option value="featured">Featured</option>
            </select>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 2rem', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>

        {/* Sidebar */}
        <aside className="hide-mob" style={{
          width: '240px', flexShrink: 0,
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '12px', padding: '1.5rem',
          position: 'sticky', top: '76px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.4rem' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '.75rem', color: 'var(--text)', letterSpacing: '.08em' }}>
              FILTERS {activeCount > 0 && <span style={{ color: 'var(--cyan)' }}>({activeCount})</span>}
            </span>
            {activeCount > 0 && (
              <button onClick={() => { setTypes([]); setCats([]); setLevels([]); setRemote(false) }}
                style={{ background: 'none', border: 'none', fontFamily: 'var(--mono)', fontSize: '.65rem', color: 'var(--cyan)', cursor: 'pointer', letterSpacing: '.06em' }}>
                CLEAR
              </button>
            )}
          </div>

          {/* Remote toggle */}
          <div style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '.7rem', cursor: 'pointer' }}>
              <div onClick={() => setRemote(!remote)} style={{
                width: '38px', height: '21px', borderRadius: '100px',
                background: remote ? 'var(--cyan)' : 'var(--surface2)',
                border: `1px solid ${remote ? 'var(--cyan)' : 'var(--border2)'}`,
                position: 'relative', cursor: 'pointer', transition: 'all .22s',
              }}>
                <div style={{
                  position: 'absolute', top: '3px', left: remote ? '18px' : '3px',
                  width: '15px', height: '15px', borderRadius: '50%',
                  background: remote ? 'var(--bg)' : 'var(--muted)',
                  transition: 'left .22s',
                }} />
              </div>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.06em' }}>REMOTE ONLY</span>
            </label>
          </div>

          <FilterGroup title="JOB TYPE" items={TYPES}  sel={types}  toggle={v => toggle(types, setTypes, v)} />
          <FilterGroup title="CATEGORY" items={CATS}   sel={cats}   toggle={v => toggle(cats, setCats, v)} />
          <FilterGroup title="LEVEL"    items={LEVELS}  sel={levels} toggle={v => toggle(levels, setLevels, v)} last />
        </aside>

        {/* Results */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '.5rem' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '.72rem', color: 'var(--muted)', letterSpacing: '.06em' }}>
              {filtered.length} / {jobs.length} JOBS
            </span>
          </div>

          {filtered.length === 0 ? (
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '5rem 2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ fontWeight: 700, marginBottom: '.5rem' }}>No jobs found</h3>
              <p style={{ color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '.9rem' }}>Try adjusting your filters or search terms</p>
              <button className="btn-cyan" onClick={() => { setSearch(''); setTypes([]); setCats([]); setLevels([]); setRemote(false) }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filtered.map((j, i) => (
                <JobCard key={j.id} job={j} delay={`d${Math.min(i + 1, 6)}`} />
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`@media(max-width:900px){.hide-mob{display:none!important}}`}</style>
    </div>
  )
}

function FilterGroup({ title, items, sel, toggle, last = false }) {
  return (
    <div style={{ marginBottom: last ? 0 : '1.4rem', paddingBottom: last ? 0 : '1.4rem', borderBottom: last ? 'none' : '1px solid var(--border)' }}>
      <h4 style={{ fontFamily: 'var(--mono)', fontSize: '.67rem', color: 'var(--muted)', letterSpacing: '.12em', marginBottom: '.85rem' }}>{title}</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
        {items.map(item => (
          <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '.55rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={sel.includes(item)} onChange={() => toggle(item)}
              style={{ width: '14px', height: '14px', accentColor: 'var(--cyan)', cursor: 'pointer' }}
            />
            <span style={{
              fontFamily: 'var(--mono)', fontSize: '.72rem', letterSpacing: '.04em',
              color: sel.includes(item) ? 'var(--cyan)' : 'var(--muted)',
              transition: 'color .15s',
            }}>{item}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
