function nonEmpty(s) {
  return String(s || '').trim()
}

function formatRange(start, end) {
  const a = nonEmpty(start)
  const b = nonEmpty(end)
  if (a && b) return `${a} – ${b}`
  return a || b
}

function joinMeta(parts) {
  return parts.map(nonEmpty).filter(Boolean).join(' • ')
}

function LinkOrText({ href, label }) {
  if (!href) return null
  const isMail = href.includes('@') && !href.startsWith('http')
  const url = isMail ? `mailto:${href}` : href
  return (
    <a href={url} target={isMail ? undefined : '_blank'} rel={isMail ? undefined : 'noopener noreferrer'}>
      {label || href}
    </a>
  )
}

export default function ResumePreview({ resume }) {
  const p = resume.personal || {}
  const skills = Array.isArray(resume.skills) ? resume.skills.filter(Boolean) : []
  const exp = Array.isArray(resume.experience) ? resume.experience : []
  const edu = Array.isArray(resume.education) ? resume.education : []

  const metaParts = [
    p.email ? { type: 'link', href: p.email, label: p.email } : null,
    p.phone ? { type: 'text', value: p.phone } : null,
    p.location ? { type: 'text', value: p.location } : null,
    p.website ? { type: 'link', href: p.website, label: p.website.replace(/^https?:\/\//, '') } : null,
    p.linkedin ? { type: 'link', href: p.linkedin, label: 'LinkedIn' } : null,
    p.github ? { type: 'link', href: p.github, label: 'GitHub' } : null,
  ].filter(Boolean)

  return (
    <div className="paperWrap">
      <article className="paper" aria-label="Resume preview">
        <header>
          <h1 className="r-name">{p.fullName || 'Your Name'}</h1>
          {p.headline ? <div className="r-headline">{p.headline}</div> : null}

          {metaParts.length ? (
            <div className="r-meta">
              {metaParts.map((m, idx) => (
                <span key={idx}>
                  {m.type === 'link' ? <LinkOrText href={m.href} label={m.label} /> : m.value}
                </span>
              ))}
            </div>
          ) : null}
        </header>

        {nonEmpty(resume.summary) ? (
          <section className="r-section">
            <h2>Summary</h2>
            <p className="r-summary">{resume.summary}</p>
          </section>
        ) : null}

        {skills.length ? (
          <section className="r-section">
            <h2>Skills</h2>
            <div className="r-skills">
              {skills.map(s => (
                <span className="r-skill" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {exp.length ? (
          <section className="r-section">
            <h2>Experience</h2>
            <div className="r-list">
              {exp.map(e => (
                <div key={e.id}>
                  <div className="r-entryTop">
                    <div>
                      <span className="r-entryTitle">{joinMeta([e.company, e.role]).replace(' • ', ' — ')}</span>
                    </div>
                    <div className="r-entryMeta">{joinMeta([formatRange(e.start, e.end), e.location])}</div>
                  </div>
                  {Array.isArray(e.bullets) && e.bullets.filter(Boolean).length ? (
                    <ul className="r-bullets">
                      {e.bullets.filter(Boolean).map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {edu.length ? (
          <section className="r-section">
            <h2>Education</h2>
            <div className="r-list">
              {edu.map(e => (
                <div key={e.id}>
                  <div className="r-entryTop">
                    <div>
                      <span className="r-entryTitle">{joinMeta([e.school, e.degree]).replace(' • ', ' — ')}</span>
                    </div>
                    <div className="r-entryMeta">{joinMeta([formatRange(e.start, e.end), e.location])}</div>
                  </div>
                  {Array.isArray(e.details) && e.details.filter(Boolean).length ? (
                    <ul className="r-bullets">
                      {e.details.filter(Boolean).map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </div>
  )
}

