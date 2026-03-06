function esc(s) {
  return String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function joinNonEmpty(parts, sep = ' • ') {
  return parts.map(p => String(p || '').trim()).filter(Boolean).join(sep)
}

export function buildResumeHtml(resume) {
  const p = resume?.personal || {}
  const summary = (resume?.summary || '').trim()
  const skills = Array.isArray(resume?.skills) ? resume.skills : []
  const edu = Array.isArray(resume?.education) ? resume.education : []
  const exp = Array.isArray(resume?.experience) ? resume.experience : []

  const metaLinks = [
    p.email ? `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>` : '',
    p.phone ? `<span>${esc(p.phone)}</span>` : '',
    p.location ? `<span>${esc(p.location)}</span>` : '',
    p.website ? `<a href="${esc(p.website)}" target="_blank" rel="noopener noreferrer">${esc(p.website)}</a>` : '',
    p.linkedin ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>` : '',
    p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : '',
  ].filter(Boolean)

  const eduHtml = edu
    .map(e => {
      const title = joinNonEmpty([e.school, e.degree], ' — ')
      const meta = joinNonEmpty([joinNonEmpty([e.start, e.end], ' – '), e.location])
      const bullets = (e.details || []).filter(Boolean)
      return `
        <div class="entry">
          <div class="top">
            <div>
              <div class="title">${esc(title)}</div>
            </div>
            <div class="meta">${esc(meta)}</div>
          </div>
          ${bullets.length ? `<ul>${bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        </div>
      `
    })
    .join('')

  const expHtml = exp
    .map(e => {
      const title = joinNonEmpty([e.company, e.role], ' — ')
      const meta = joinNonEmpty([joinNonEmpty([e.start, e.end], ' – '), e.location])
      const bullets = (e.bullets || []).filter(Boolean)
      return `
        <div class="entry">
          <div class="top">
            <div>
              <div class="title">${esc(title)}</div>
            </div>
            <div class="meta">${esc(meta)}</div>
          </div>
          ${bullets.length ? `<ul>${bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        </div>
      `
    })
    .join('')

  const skillsHtml = skills
    .filter(Boolean)
    .map(s => `<span class="skill">${esc(s)}</span>`)
    .join('')

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${esc(p.fullName || 'Resume')}</title>
    <style>
      :root { --text:#0f172a; --muted:rgba(15,23,42,.70); --border:rgba(15,23,42,.12); }
      body { margin:0; padding:24px; font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif; color:var(--text); }
      .page { max-width:860px; margin:0 auto; }
      h1 { margin:0; font-size:30px; letter-spacing:-.03em; }
      .headline { margin:6px 0 0; font-size:14px; font-weight:600; color:var(--muted); }
      .metaRow { margin-top:12px; display:flex; flex-wrap:wrap; gap:10px 14px; font-size:12px; color:var(--muted); }
      .metaRow a { color:rgba(15,23,42,.88); text-decoration:none; }
      .metaRow a:hover { text-decoration:underline; }
      .section { margin-top:18px; }
      .section h2 { margin:0 0 8px; font-size:12px; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); }
      p { margin:0; font-size:13px; line-height:1.55; }
      .entry { padding:10px 0; border-top:1px solid var(--border); }
      .entry:first-of-type { border-top:none; padding-top:0; }
      .top { display:flex; flex-wrap:wrap; gap:10px; align-items:baseline; justify-content:space-between; }
      .title { font-weight:700; font-size:13px; }
      .meta { font-size:12px; color:var(--muted); }
      ul { margin:6px 0 0; padding-left:18px; font-size:12.5px; line-height:1.5; color:rgba(15,23,42,.82); }
      .skills { display:flex; flex-wrap:wrap; gap:8px; }
      .skill { font-size:12px; padding:6px 10px; border-radius:999px; border:1px solid var(--border); background:rgba(15,23,42,.04); }
      @page { margin:14mm; }
    </style>
  </head>
  <body>
    <div class="page">
      <h1>${esc(p.fullName || 'Your Name')}</h1>
      ${p.headline ? `<div class="headline">${esc(p.headline)}</div>` : ''}
      ${metaLinks.length ? `<div class="metaRow">${metaLinks.join('')}</div>` : ''}

      ${summary ? `<div class="section"><h2>Summary</h2><p>${esc(summary)}</p></div>` : ''}

      ${skillsHtml ? `<div class="section"><h2>Skills</h2><div class="skills">${skillsHtml}</div></div>` : ''}

      ${expHtml ? `<div class="section"><h2>Experience</h2>${expHtml}</div>` : ''}

      ${eduHtml ? `<div class="section"><h2>Education</h2>${eduHtml}</div>` : ''}
    </div>
  </body>
</html>`
}

