import { useNavigate } from 'react-router-dom'

export default function JobCard({ job, delay = '' }) {
  const navigate = useNavigate()

  return (
    <div
      className={`dark-card afu ${delay}`}
      onClick={() => navigate(`/jobs/${job.id}`)}
      style={{ padding: '1.6rem', cursor: 'pointer', position: 'relative' }}
    >
      {job.featured && (
        <div style={{
          position: 'absolute', top: '14px', right: '14px',
          fontFamily: 'var(--mono)', fontSize: '.62rem',
          color: 'var(--cyan)', letterSpacing: '.1em',
          border: '1px solid var(--cyan)', borderRadius: '4px',
          padding: '.15rem .5rem',
        }}>FEATURED</div>
      )}

      {/* Logo + company */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '.9rem' }}>
        <div style={{
          width: '48px', height: '48px', borderRadius: '10px', flexShrink: 0,
          background: 'var(--surface2)', border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
        }}>{job.logo}</div>
        <div>
          <h3 style={{ fontWeight: 700, fontSize: '.98rem', color: 'var(--text)', marginBottom: '.2rem', lineHeight: 1.3 }}>{job.title}</h3>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '.72rem', color: 'var(--cyan)', letterSpacing: '.04em' }}>{job.company}</span>
        </div>
      </div>

      {/* Meta row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '.9rem' }}>
        {[
          { label: job.location },
          { label: job.salary },
          { label: job.exp },
        ].map((m, i) => (
          <span key={i} style={{
            background: 'var(--surface2)', border: '1px solid var(--border)',
            borderRadius: '5px', padding: '.2rem .6rem',
            fontSize: '.74rem', color: 'var(--muted)', fontFamily: 'var(--mono)',
          }}>{m.label}</span>
        ))}
      </div>

      {/* Skills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.35rem', marginBottom: '1.1rem' }}>
        {job.skills.slice(0, 3).map(s => (
          <span key={s} style={{
            background: 'rgba(0,229,255,.07)', border: '1px solid rgba(0,229,255,.18)',
            borderRadius: '4px', padding: '.18rem .6rem',
            fontSize: '.72rem', color: 'var(--cyan)', fontFamily: 'var(--mono)',
          }}>{s}</span>
        ))}
        {job.skills.length > 3 && (
          <span style={{
            background: 'var(--surface2)', border: '1px solid var(--border)',
            borderRadius: '4px', padding: '.18rem .55rem',
            fontSize: '.72rem', color: 'var(--muted)', fontFamily: 'var(--mono)',
          }}>+{job.skills.length - 3}</span>
        )}
      </div>

      {/* Footer */}
      <div style={{
        borderTop: '1px solid var(--border)', paddingTop: '.9rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', gap: '.35rem', flexWrap: 'wrap' }}>
          <Tag text={job.type}  color={job.type === 'Internship' ? '#10b981' : 'var(--cyan)'} />
          <Tag text={job.level} color={job.level === 'Senior' ? '#f59e0b' : job.level === 'Entry' ? '#10b981' : 'var(--purple)'} />
          {job.remote && <Tag text="Remote" color="#10b981" />}
        </div>
        <span style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--muted2)' }}>{job.posted}</span>
      </div>
    </div>
  )
}

function Tag({ text, color }) {
  return (
    <span style={{
      fontFamily: 'var(--mono)', fontSize: '.65rem', letterSpacing: '.06em',
      border: `1px solid ${color}44`,
      background: `${color}10`,
      color, borderRadius: '4px', padding: '.15rem .5rem',
    }}>{text}</span>
  )
}
